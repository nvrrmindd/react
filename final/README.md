# SkillShift: AI Career Switch (React end-term project)

AI tools already do a large part of the routine work in many professions. **SkillShift** helps a person whose job is
at risk choose a safer career and plan the switch:

1. **Check the risk.** Browse 120 careers (40 professions × 3 levels). Each one shows how much of the typical work AI
   can already do, its AI risk, salary, 5-year demand forecast and required skills.
2. **Describe your skills.** Create one or more *skill profiles*: what you can do now and how many hours a week you can study.
3. **Build a transition plan.** Choose a career and a profile. The app compares them, lists the missing skills and
   estimates the time needed. Tick skills off as you learn them, and readiness, weeks left and status update.

Also: saved careers with personal notes (guests keep them in the browser), a dashboard with market statistics, and
PWA/offline support.

> The career numbers are a generated study dataset, not real labour-market statistics.

- **Live app:** https://nvrrmindd.github.io/react/final/dist/
- **Repository:** https://github.com/nvrrmindd/react (folder `final/`)

## Tech stack

React 19 · React Router · Context API · Firebase Authentication · Cloud Firestore · Vite · hand-written Service Worker

## Setup

```bash
cd final
npm install
cp .env.example .env.local     # put your Firebase web config here
npm run dev                    # http://localhost:5173/react/final/dist/
npm run build                  # production build -> dist/
npm run seed                   # (optional) regenerate public/api/careers.json
```

Firebase console:
1. Authentication: enable the **Email/Password** (and Google) providers, and add `nvrrmindd.github.io` to *Authorized domains*.
2. Firestore Database → **Rules**: paste `firestore.rules` → Publish.

To test locally with emulators: `npx firebase emulators:start --only auth,firestore` and `VITE_USE_EMULATORS=true`.

### Environment variables

| Name | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | `<project>.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project id |
| `VITE_FIREBASE_STORAGE_BUCKET` | storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | sender id |
| `VITE_FIREBASE_APP_ID` | app id |
| `VITE_USE_EMULATORS` | optional, `true` = use local Firebase emulators |

### Deployment

GitHub Pages serves the repository root. `vite.config.js` uses `base: '/react/final/dist/'`, and the built `dist/`
folder is committed. For deep links like `/react/final/dist/careers/5`, the root `404.html` loads `final/dist/index.html`.
Change `VERSION` in `public/sw.js` on every deploy, so old caches are removed.

## Project structure

```
src/
  main.jsx               providers: AuthProvider -> FavoritesProvider -> BrowserRouter
  App.jsx                all routes (nested, dynamic, protected, lazy, 404)
  layouts/RootLayout     shared layout: NavBar, online status, ErrorBoundary + Suspense + <Outlet/>
  pages/                 one file per page
  components/            reusable UI: CareerCard, Filters, Pagination, FormField, Alert, StatusMessage,
                         StatCard, Breakdown, ProgressBar, SkillProfileForm, PlanPanel, PlanCard, ...
  hooks/                 custom hooks (data fetching, debounce, URL filters, business logic)
  context/               global state: AuthContext, FavoritesContext
  services/              API + Firebase + localStorage + pure business logic (no React)
public/
  api/careers.json       seed data for the Fake API (120 careers)
  sw.js                  service worker
  manifest.webmanifest   PWA manifest
scripts/generate-careers.mjs   generates the seed data
firestore.rules          server-side security rules
```

## Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home | public |
| `/about` | About | public |
| `/login`, `/signup` | Login / Sign up | public |
| `/careers` | Careers list (search, filters, sorting, pagination in the URL) | public |
| `/careers/:id` | Career details + transition plan panel | public (plan needs login) |
| `/dashboard` | Dashboard | public (personal stats need login) |
| `/favorites` | Saved careers | public (guest: localStorage) |
| `/skills` | Skill profiles (CRUD) | **logged in** |
| `/profile` | Profile + transition plans | **logged in** |
| `/offline` | Offline page | public |
| `*` | 404 | public |

9 pages are lazy loaded with `React.lazy` + `Suspense`.

## API documentation

### 1. Careers: Fake REST API (`src/services/careersApi.js`)

Every call returns a Promise with a random 300–900 ms delay and accepts an `AbortSignal`. The data is loaded over HTTP
from `public/api/careers.json`, and filtering, sorting and paging happen in the API layer from query parameters.

| Endpoint | Description |
|---|---|
| `GET /careers?search=&category=&level=&aiRisk=&demand=&format=&minSalary=&sort=&page=&pageSize=` | `{ items, total, page, pageSize, totalPages }` |
| `GET /careers/:id` | one career, or an error with `status: 404` |
| `GET /careers/all` | all careers (dashboard) |

- `search`: title, field or skill (contains, case-insensitive)
- filters: `category`, `level` (Entry/Middle/Senior), `aiRisk` (Low/Medium/High), `demand` (Low/Medium/High), `format` (Office/Hybrid/Remote), `minSalary`
- `sort`: `growth` (default), `risk`, `salary-desc`, `salary-asc`, `title`
- `page` (from 1), `pageSize` (1–50, default 9)

Career model:
```
{ id, title, category, level, salary, aiRisk, automationPercent, growthForecast, demand,
  format, learnMonths, minExperience, skills[], aiTools[], description }
```

### 2. Skill profiles: Firestore `users/{uid}/profiles/{id}` (`src/services/profilesService.js`), full CRUD

`subscribeProfiles` (read, live), `createProfile`, `updateProfile`, `deleteProfile`.
```
{ title, currentRole, skills[], experienceYears, hoursPerWeek, about, createdAt, updatedAt }
```
Validated in the form (`services/validation.js`) and in `firestore.rules`.

### 3. Transition plans: Firestore `users/{uid}/plans/{careerId}` (`src/services/plansService.js`)

The business operation that connects a career and a skill profile:
- `createPlan(uid, career, profile)`: compares skills, saves `haveSkills`, `steps` (missing skills) and progress. One plan per career.
- `toggleStep(uid, plan, skill)`: marks a skill as learned or not learned, then recalculates readiness, weeks and status.
- `deletePlan(uid, careerId)`

```
{ careerId, careerTitle, level, category, salary, aiRisk, profileId, profileTitle, hoursPerWeek,
  haveSkills[], steps[{ skill, done }], readiness, weeksLeft, status, createdAt, updatedAt }
```
The formulas live in `src/services/planning.js` (pure functions):
- `readiness = (skills you have + learned steps) / all career skills × 100`
- `weeksLeft = remaining steps × 40 h / hoursPerWeek`
- `status`: `Ready` at 100%, `In progress` once at least one step is done, otherwise `Not started`

### 4. Saved careers: `users/{uid}/favorites/{careerId}`, or localStorage for guests (`src/services/favoritesService.js`)

`{ careerId, title, level, category, salary, note, savedAt }`. When a guest logs in, their saved careers are moved into the account.

### Security

`firestore.rules`: a user can read and write only `users/{their uid}/...`. Profiles and plans are also validated on the server.

## Implemented features

- Routing: shared layout, nested and dynamic routes, protected routes (redirect to login and back), custom 404, 9 lazy pages
- Search with debounce (400 ms), 6 filters, 5 sort options, pagination with page size, everything synced to the URL with `useSearchParams` (survives refresh and Back/Forward)
- No duplicate requests (request key + 60 s in-memory cache); stale and out-of-order responses ignored (AbortController + `ignore` flag)
- Loading, error (with retry), empty and invalid-id states
- Firebase Auth: sign up (email check, password ≥ 8 characters with a number and a special character, confirmation), log in, Google, log out, persistent session, user shown in the navbar
- Skill profiles CRUD with validation, success and error messages, live updates
- Transition plan: preview before saving, checklist, recalculated readiness, weeks and status, visible on the career card, details page, profile and dashboard
- Saved careers with notes (guest → localStorage, user → Firestore, merged on login)
- Profile page: account info, counters, all plans
- Dashboard: 5 statistics + 4 breakdowns + top 5 list, level filter, rows link to the filtered list
- PWA: manifest, service worker, pre-cached app shell and all chunks, network-first data, cache-first assets, versioned cache cleanup, update button, offline page, online/offline indicator, Firestore offline cache
- Design in the style of our Trustable project (lavender, plum, violet, serif headings, soft cards, translucent chrome shapes in the background); 24 freely licensed photos from Wikimedia Commons (credits on the About page)
- Responsive layout (mobile menu), accessible forms (labels, `aria-invalid`, error text), `prefers-reduced-motion` support

Custom hooks: `useFetch`, `useCareers`/`useCareer`/`useAllCareers`, `useDebounce`, `useCareerFilters`,
`useSkillProfiles`, `usePlans`, `useFavorites`, `useDashboardStats`, `useOnlineStatus`.
