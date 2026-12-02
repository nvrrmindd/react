# Подготовка к защите — AI Era Jobs (Career Hub)

## 1. Идея проекта (говорить первым, 30 секунд)

«Это job board для IT‑вакансий в эпоху AI. У каждой вакансии есть AI risk — насколько работу может заменить AI.
Пользователь ищет вакансии, создаёт резюме и откликается на вакансию резюме. Приложение сравнивает резюме
с вакансией, считает match score и сразу даёт статус: Interview, Under review или Rejected.»

Три связанные сущности:

| Сущность | Где хранится | Что с ней делаем |
|---|---|---|
| **Jobs** (primary, 120 шт.) | Fake REST API `services/jobsApi.js` + `public/api/jobs.json` | поиск, 5 фильтров, сортировка, пагинация, детали |
| **Resumes** (secondary) | Firestore `users/{uid}/resumes` | полный CRUD |
| **Applications** (третий ресурс, бизнес‑фича) | Firestore `users/{uid}/applications` | Job + Resume → match score → статус; withdraw, delete |
| Favorites (персональное) | гость: localStorage, юзер: Firestore `users/{uid}/favorites` | сохранить, удалить, заметка |

## 2. Сценарий демонстрации (порядок показа)

1. **Home** → «Browse jobs».
2. **Jobs**: напечатать `react` в поиск → показать, что запрос уходит через 400 мс (debounce), URL меняется
   (`?search=react`). Выбрать Level = Middle, City = Remote, Sort = Salary high→low, Per page = 6, перейти на стр. 2.
   **Обновить страницу (F5)** — всё сохранилось. Нажать «Назад» в браузере — фильтры откатываются.
3. Открыть вакансию → **Details** (12 полей). Нажать ♡ Save (как гость).
4. Открыть `/jobs/9999` → «Job does not exist» (обработка неверного id). Открыть `/abc` → **404**.
5. Открыть `/profile` гостем → редирект на **Login** (protected route).
6. **Signup**: показать ошибки валидации (плохой email, пароль без цифры/спецсимвола, пароли не совпадают),
   потом создать аккаунт. В навбаре появится имя. Favorites: гостевое избранное перенеслось в аккаунт.
7. **My resumes**: Create (показать валидацию пустой формы), Edit, обновить страницу — данные остались, Delete.
8. Открыть вакансию → справа панель **Apply**: выбрать резюме, показать «Match preview» (считается на лету),
   нажать Apply → «Application sent! Match 85% → Interview». Нажать Withdraw → можно откликнуться снова.
9. **Profile**: инфо об аккаунте, счётчики, список откликов со score и статусом.
10. **Dashboard**: 5 статистик, переключатель уровня, клик по «Remote» в breakdown → открывается отфильтрованный список.
11. **Logout → Login** снова — резюме, отклики, избранное на месте (Firestore).
12. **PWA**: в Chrome значок «Установить» в адресной строке → установить.
    DevTools → Application → Manifest / Service Workers / Cache Storage (показать `final-shell-v1`, `final-data-v1`).
    DevTools → Network → Offline: индикатор стал красным «Offline», навигация по страницам работает, список вакансий
    и профиль открываются из кэша. Включить сеть — индикатор «Online».

## 3. Архитектура — где что лежит

```
src/
  main.jsx          AuthProvider → FavoritesProvider → BrowserRouter → App
  App.jsx           все маршруты
  layouts/          RootLayout: NavBar + PwaStatus + ErrorBoundary + Suspense + <Outlet/>
  pages/            по одному файлу на страницу (только отображение)
  components/       переиспользуемые UI‑компоненты
  hooks/            custom hooks (логика состояния)
  context/          глобальное состояние (Auth, Favorites)
  services/         API, Firebase, localStorage, бизнес‑логика — без React
```

Правило: **компоненты только рисуют и обрабатывают клики**. Запросы — в `services/`, состояние и логика — в `hooks/`.
Даже `localStorage` вызывается только в `services/storage.js`.

## 4. Routing (`App.jsx`)

- **Shared layout**: `<Route path="/" element={<RootLayout/>}>` — внутри `<Outlet/>` рисуется текущая страница.
- **Nested routes**: `jobs` → `index` (список) и `:id` (детали).
- **Dynamic route**: `/jobs/:id`, id берём через `useParams()`.
- **Protected**: layout‑route `<Route element={<ProtectedRoute/>}>` с детьми `profile`, `resumes`.
  `ProtectedRoute`: пока Firebase восстанавливает сессию (`loading`) — спиннер; нет user → `<Navigate to="/login" state={{from}}/>`;
  иначе `<Outlet/>`. После логина `LoginPage` возвращает на `state.from`.
- **404**: `path="*"`.
- **Lazy loading**: `const JobsPage = lazy(() => import('./pages/JobsPage'))` — 9 страниц. Vite делает отдельный
  JS‑файл (chunk) на каждую. `<Suspense fallback={...}>` в RootLayout показывает «Loading page…», пока chunk грузится.
- **ErrorBoundary** (классовый компонент — у хуков нет аналога `componentDidCatch`): если chunk не загрузился офлайн → OfflinePage.

## 5. Данные и запросы

### Fake API (`services/jobsApi.js`)
- Работает как сервер: `request('/jobs?level=Senior&page=2')` → разбирает URL через `URLSearchParams`, фильтрует,
  сортирует, режет на страницу и возвращает `{ items, total, page, pageSize, totalPages }`.
- Возвращает **Promise** со случайной задержкой 300–900 мс → ответы могут прийти **не по порядку** (это специально).
- Поддерживает `AbortSignal` — запрос можно отменить.
- Данные (120 вакансий) скачиваются по HTTP из `public/api/jobs.json` → Service Worker может их кэшировать.
- **Кэш** в памяти `Map(url → {time, data})` на 60 секунд — повторный одинаковый запрос не выполняется.
- Почему это не «клиентская фильтрация уже загруженной страницы»: компонент получает только одну страницу (9 шт.);
  фильтрация происходит в «серверном» слое по query‑параметрам, как на настоящем бэкенде.

### `useFetch(fetcher, key)` — главный хук запросов
```js
useEffect(() => {
  let ignore = false
  const controller = new AbortController()
  fetcher(controller.signal).then(data => { if (!ignore) setState(...) })
  return () => { ignore = true; controller.abort() }   // cleanup
}, [key])
```
- **Stale responses / race condition**: при смене фильтров React вызывает cleanup старого эффекта →
  старый запрос отменяется (`abort`) и `ignore = true`, поэтому медленный старый ответ не перезапишет новый.
- **Нет дублей**: эффект зависит от `key` = строка запроса. Если значения не изменились — строка та же — запроса нет.
- Пока грузится новая страница, старые данные остаются на экране полупрозрачными (не мигает).

### Debounce (`useDebounce`)
`setTimeout` на 400 мс; при каждой новой букве cleanup делает `clearTimeout`. В URL (и в запрос) уходит только
финальное значение. В `Filters` есть проверка `if (debounced !== filters.search)` — не пишем то же самое.

### URL‑синхронизация (`useJobFilters`)
`useSearchParams()` — фильтры читаются **из URL**, а не из useState. Поэтому: F5 сохраняет, Back/Forward работает,
ссылкой можно поделиться. Дефолтные значения в URL не пишутся (чистый URL). Любой фильтр, кроме `page`, сбрасывает страницу на 1.

## 6. Аутентификация (`context/AuthContext.jsx`)

- Firebase Auth: `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `signInWithPopup` (Google), `signOut`.
- **Сессия сохраняется**: Firebase хранит токен в IndexedDB; `onAuthStateChanged` при старте восстанавливает пользователя.
  `loading = true`, пока Firebase не ответил — поэтому protected route не выкидывает на login при F5.
- **Reactive state**: `user` лежит в Context → все компоненты (`useAuth()`) перерисовываются при логине/логауте.
- Валидация signup — `services/validation.js`: regex email, длина ≥ 8, `/\d/` цифра, `/[^A-Za-z0-9]/` спецсимвол, совпадение паролей.
- Ошибки Firebase (`auth/email-already-in-use` и т.д.) переводятся в понятный текст.
- **Безопасность данных**: защищённый роут в React — это только UI. Настоящая защита — **Firestore Security Rules**
  (`firestore.rules`): `request.auth.uid == userId`. Пользователь B не может прочитать `users/A/...` даже через API (проверено: 403).
  Плюс серверная валидация резюме в правилах.

## 7. State management

- **Глобальное (Context)**: `AuthContext` (user, loading, login/logout), `FavoritesContext` (список избранного —
  нужен сразу в навбаре‑счётчике, карточках, деталях, странице избранного).
- **Локальное (useState)**: значения форм, ошибки, «Saving…», сообщения об успехе, переключатель уровня на дашборде,
  какое резюме редактируется.
- **Почему Context, а не Redux**: состояния мало, Context + custom hooks проще; Redux Toolkit нужен для большого
  общего состояния с множеством действий.
- `useMemo`: статистика дашборда (`useDashboardStats`), match preview, `value` контекста (чтобы не было лишних перерисовок).
- `useCallback`: функции в контекстах (`toggleFavorite`, `login`) и `refetch` — стабильные ссылки для зависимостей эффектов.
- Без дублирования: `count` избранного не хранится отдельно — вычисляется `favorites.length`.

### Custom hooks (минимум 3 требовалось — их 10)
| Хук | Тип |
|---|---|
| `useDebounce` | debounce |
| `useFetch`, `useJobs/useJob/useAllJobs` | data fetching (loading/error/data) |
| `useJobFilters` | синхронизация с URL |
| `useResumes` | CRUD резюме (бизнес) |
| `useApplications` | отклик/отзыв + summary (бизнес) |
| `useFavorites` | избранное (бизнес) |
| `useDashboardStats` | вычисления (useMemo) |
| `useOnlineStatus` | online/offline события |

## 8. Бизнес‑фича — отклик с match score (`services/matching.js`)

```
skills  = (совпавшие навыки / навыки вакансии) * 60
level   = тот же уровень 20, соседний 10, иначе 0
salary  = ожидания ≤ зарплаты 20, до +20% → 10, иначе 0
score ≥ 70 → Interview, ≥ 40 → Under review, иначе Rejected
```
`applyToJob` (applicationsService): проверяет, нет ли уже активного отклика (doc id = jobId → один отклик на вакансию),
считает match, сохраняет в Firestore. Результат виден сразу (alert + блок со score), в карточке на списке
(бейдж статуса), в профиле и на дашборде. Withdraw меняет статус на `Withdrawn` (update), Delete удаляет.

## 9. PWA и офлайн (`public/sw.js`, `manifest.webmanifest`)

- **Manifest**: name, short_name, icons 192/512, `display: standalone`, theme color → приложение устанавливается.
- **Регистрация SW**: `components/PwaStatus.jsx` → `navigator.serviceWorker.register('sw.js')`.
- **install**: кладёт в кэш app shell (index.html, manifest, иконки, jobs.json) + **все JS/CSS чанки** из
  `asset-manifest.json` (его генерирует Vite, `build.manifest`) — поэтому даже ленивые страницы работают офлайн.
- **activate**: удаляет старые кэши (другая `VERSION`) — это **инвалидация кэша**. При деплое меняем `VERSION`.
  Новый SW ждёт → появляется кнопка «Update» → `skipWaiting()` → перезагрузка.
- **fetch, стратегии**:
  - навигация (`request.mode === 'navigate'`): сеть, офлайн → закэшированный `index.html` (SPA сама покажет нужную страницу);
  - `api/jobs.json`: **network‑first** — свежие данные онлайн, кэш офлайн;
  - остальные свои файлы: **cache‑first** — у файлов хеш в имени, они не меняются.
  - Запросы к Firebase не трогаем — у Firestore свой офлайн‑кэш (`persistentLocalCache` в `services/firebase.js`, IndexedDB),
    поэтому профиль, резюме, отклики видны офлайн.
- **Offline page** `/offline` + показ в ErrorBoundary, когда ресурс недоступен; кнопка Retry.
- **Индикатор** Online/Offline — `useOnlineStatus` (события `online`/`offline`).
- Ещё один уровень кэша — in‑memory 60 с в `jobsApi` (сбрасывается `jobsApi.clearCache()` / перезагрузкой).

## 10. Вероятные вопросы и короткие ответы

- **Что такое Virtual DOM / reconciliation?** React строит дерево объектов, сравнивает новое со старым (diff) и меняет
  в реальном DOM только отличия. `key` в списках помогает понять, какой элемент какой.
- **Зачем `key`?** Чтобы React правильно сопоставлял элементы списка между рендерами; индекс как key ломается при удалении/сортировке.
- **useEffect cleanup — когда вызывается?** Перед следующим запуском эффекта и при размонтировании. У меня: abort запроса, clearTimeout, отписка от Firestore (`onSnapshot` возвращает unsubscribe).
- **Почему в StrictMode эффекты запускаются дважды?** В dev React монтирует → размонтирует → монтирует, чтобы проверить, что cleanup корректный. В production один раз.
- **useMemo vs useCallback?** useMemo кэширует *значение*, useCallback кэширует *функцию*. Оба пересчитываются только при смене зависимостей.
- **Context vs props drilling?** Context передаёт данные любому вложенному компоненту без прокидывания через props. Минус: все потребители перерисовываются при смене value — поэтому value обёрнут в useMemo.
- **Promise, async/await, event loop?** Promise — объект будущего результата. `await` приостанавливает async‑функцию, не блокируя поток. Колбэки промисов — microtasks, выполняются раньше setTimeout (macrotask).
- **Promise.all** — использую при переносе гостевого избранного в аккаунт (несколько записей параллельно).
- **AbortController?** Создаёт `signal`; `controller.abort()` отменяет fetch/мой fake request → промис отклоняется с `AbortError`, который я игнорирую.
- **Debounce vs throttle?** Debounce — выполнить после паузы; throttle — не чаще раза в N мс.
- **Где хранится токен и как он проверяется?** Firebase SDK хранит токен в IndexedDB, автоматически обновляет его и отправляет с каждым запросом в Firestore; Firestore проверяет его на сервере, в rules доступен как `request.auth`.
- **Почему `localStorage` не в компонентах?** Это побочный эффект и деталь хранения; если поменяем хранилище — правим только сервис.
- **Что будет, если два запроса придут в обратном порядке?** Старый уже отменён/помечен `ignore` — его результат не попадёт в state.
- **Как работает lazy?** `import()` — динамический импорт, возвращает Promise модуля. `React.lazy` превращает его в компонент, который «приостанавливается» (suspend), пока модуль не загрузился; `Suspense` показывает fallback.
- **Controlled vs uncontrolled input?** Controlled — значение в state (`value` + `onChange`), так у меня во всех формах.

### Возможное live coding (потренируйся)
- Добавить ещё один фильтр (например, по AI‑инструменту): добавить `tool` в `defaultFilters` (`useJobFilters`),
  select в `Filters.jsx`, строку `if (tool) result = result.filter(j => j.aiTools.includes(tool))` в `listJobs`.
- Добавить сортировку «по компании»: новая строка в `SORTS` (`constants.js`) + ветка в `sort` в `jobsApi.js`.
- Добавить поле в резюме (например, `city`): форма `ResumeForm`, `toData` в `resumesService`, валидация.
- Написать хук `useLocalStorage(key, initial)` или `useToggle`.
- Добавить статистику на дашборд: посчитать в `useDashboardStats`, вывести `<StatCard/>`.
