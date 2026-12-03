# Подготовка к защите: SkillShift (AI Career Switch)

## 1. Идея проекта (первые 30 секунд)

«ИИ уже делает часть работы во многих профессиях: бухгалтер, копирайтер, оператор колл-центра. SkillShift помогает
человеку, чья работа под угрозой, выбрать более безопасную профессию и спланировать переход. Для каждой профессии видно,
сколько задач ИИ уже умеет делать, какой спрос через 5 лет и какие нужны навыки. Пользователь описывает свои навыки,
выбирает профессию, и приложение строит план: каких навыков не хватает и сколько недель учиться. Выучил навык —
отметил, и готовность растёт».

Чем это не job board: здесь нет вакансий и откликов. Сущность — **профессия**, а результат — **план обучения с прогрессом**.

| Сущность | Где хранится | Что делаем |
|---|---|---|
| **Careers** (primary, 120 шт.) | Fake REST API `services/careersApi.js` + `public/api/careers.json` | поиск, 6 фильтров, 5 сортировок, пагинация, детали |
| **Skill profiles** (secondary) | Firestore `users/{uid}/profiles` | полный CRUD |
| **Transition plans** (третий ресурс, бизнес-фича) | Firestore `users/{uid}/plans/{careerId}` | профиль + профессия → план; отметить навык → пересчёт; удалить |
| Saved careers (персональное) | гость: localStorage, после входа: Firestore `users/{uid}/favorites` | сохранить, удалить, заметка |

Почему 120: 40 профессий × 3 уровня (Entry / Middle / Senior). У каждого уровня своя зарплата, % автоматизации и опыт.
Данные генерирует скрипт `scripts/generate-careers.mjs`. Это учебная модель, а не реальная статистика: так и говори.

## 2. Сценарий демонстрации (по порядку)

1. **Home** → «Find safer careers».
2. **Careers**: введи `excel` в поиск. Запрос уходит через 400 мс (debounce), URL меняется (`?search=excel`).
   Выбери Field = Finance, AI risk = High, Sort = Salary high→low, Per page = 6, перейди на страницу 2.
   **F5**: всё сохранилось. **«Назад» в браузере**: фильтры откатываются.
3. Открой профессию → **Details** (12+ полей: риск, % задач ИИ, спрос, формат, время обучения, опыт, навыки, AI-инструменты…).
   Нажми **Save**, пока ты гость.
4. `/careers/9999` → «Career does not exist» (неверный id). `/abc` → **404**.
5. `/profile` гостем → редирект на **Login** (protected route).
6. **Signup**: покажи ошибки (плохой email, пароль без цифры или спецсимвола, пароли не совпадают), потом создай
   аккаунт. В навбаре появится имя. Saved: гостевые сохранения перенеслись в аккаунт.
7. **My skills** (CRUD): Create (сначала отправь пустую форму, чтобы показать валидацию), например
   «Me as accountant», навыки `Excel, Accounting, Communication`, 10 ч/неделю. Edit → F5 (данные остались) → потом можно Delete.
8. Открой, например, **Data Analyst** или **Financial Analyst** → справа панель **Your transition plan**:
   выбери профиль, покажи preview («Ready now 40%, about 12 weeks, To learn: …»), нажми **Create plan**.
   Отметь галочкой выученный навык: readiness растёт, недели уменьшаются, статус меняется на *In progress*.
   Отметь все: статус *Ready*.
9. Вернись в список: на карточке появился бейдж «Plan: 60%».
10. **Profile**: данные аккаунта, счётчики (профили, сохранённые, планы, средняя готовность, выученные навыки), все планы с чек-листами.
11. **Dashboard**: 5 статистик и 4 разбивки, переключатель уровня. Клик по «Finance» в «AI automation by field» →
    открывается отфильтрованный список.
12. **Logout → Login**: профили, планы и сохранённые на месте (Firestore).
13. **PWA**: в Chrome значок «Установить» в адресной строке. DevTools → Application → Manifest / Service Workers /
    Cache Storage (`final-shell-v7`, `final-data-v7`). Network → Offline: индикатор «Offline», страницы открываются,
    список профессий и профиль берутся из кэша. Включи сеть → «Online».

## 3. Архитектура

```
src/
  main.jsx          AuthProvider → FavoritesProvider → BrowserRouter → App
  App.jsx           все маршруты
  layouts/          RootLayout: NavBar + PwaStatus + ErrorBoundary + Suspense + <Outlet/>
  pages/            по одному файлу на страницу (только отображение)
  components/       переиспользуемый UI
  hooks/            custom hooks (состояние и логика)
  context/          глобальное состояние (Auth, Favorites)
  services/         API, Firebase, localStorage, чистая бизнес-логика, без React
```

Правило: **компоненты только рисуют и обрабатывают клики**. Запросы лежат в `services/`, состояние и логика — в `hooks/`.
`localStorage` вызывается только в `services/storage.js`. Формулы плана — в `services/planning.js`
(чистые функции без React и Firebase, их легко объяснить и протестировать).

## 4. Routing (`App.jsx`)

- **Shared layout**: `<Route path="/" element={<RootLayout/>}>`, текущая страница рисуется внутри `<Outlet/>`.
- **Nested routes**: `careers` → `index` (список) и `:id` (детали).
- **Dynamic route**: `/careers/:id`, id берём через `useParams()`.
- **Protected**: layout-route `<Route element={<ProtectedRoute/>}>` с детьми `profile` и `skills`.
  Пока Firebase восстанавливает сессию (`loading`), показывается спиннер. Если user нет — `<Navigate to="/login" state={{from}}/>`,
  иначе `<Outlet/>`. После логина `LoginPage` возвращает на `state.from`.
- **404**: `path="*"`.
- **Lazy loading**: `const CareersPage = lazy(() => import('./pages/CareersPage'))` — так сделано для 9 страниц.
  Vite собирает каждую в отдельный chunk, а `<Suspense fallback>` показывает «Loading page…».
- **ErrorBoundary** — классовый компонент: у хуков нет аналога `componentDidCatch`. Если chunk не загрузился офлайн, показывается OfflinePage.

## 5. Данные и запросы

### Fake API (`services/careersApi.js`)
- Работает как сервер: `request('/careers?level=Senior&page=2')` разбирает URL через `URLSearchParams`, фильтрует,
  сортирует, режет на страницу и возвращает `{ items, total, page, pageSize, totalPages }`.
- Возвращает **Promise** со случайной задержкой 300–900 мс, поэтому ответы могут прийти **не по порядку** (так задумано).
- Поддерживает `AbortSignal`: запрос можно отменить.
- 120 записей скачиваются по HTTP из `public/api/careers.json`, поэтому Service Worker может их кэшировать.
- **Кэш в памяти** `Map(url → {time, data})` на 60 секунд: одинаковый запрос не выполняется повторно.
- Почему это не «клиентская фильтрация»: компонент получает только одну страницу (9 шт.). Фильтрация идёт
  в «серверном» слое по query-параметрам, как на настоящем бэкенде.

### `useFetch(fetcher, key)`
```js
useEffect(() => {
  let ignore = false
  const controller = new AbortController()
  fetcher(controller.signal).then(data => { if (!ignore) setState(...) })
  return () => { ignore = true; controller.abort() }   // cleanup
}, [key])
```
- **Stale responses**: при смене фильтров React вызывает cleanup старого эффекта. Старый запрос отменяется
  и помечается `ignore`, поэтому его ответ не перезапишет новый.
- **Нет дублей**: эффект зависит от `key` (строки запроса). Значения не поменялись → строка та же → запроса нет.
- Пока грузится новая страница, старые карточки остаются на экране полупрозрачными.

### Debounce (`useDebounce`)
`setTimeout` на 400 мс, при каждой новой букве cleanup делает `clearTimeout`. В URL уходит только финальное значение.

### URL-синхронизация (`useCareerFilters`)
Фильтры читаются **из URL** через `useSearchParams()`, а не из useState. Поэтому F5 их сохраняет, Back/Forward работает, а ссылкой можно поделиться.
Значения по умолчанию в URL не пишутся. Любой фильтр, кроме `page`, сбрасывает страницу на 1.

## 6. Аутентификация (`context/AuthContext.jsx`)

- Firebase Auth: `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `signOut`.
- **Сессия сохраняется**: Firebase хранит токен в IndexedDB, `onAuthStateChanged` восстанавливает user при старте.
  Пока ответа нет, `loading = true`, поэтому protected route не выкидывает на login при F5.
- **Reactive**: `user` лежит в Context, все `useAuth()` перерисовываются при логине и логауте.
- Валидация signup (`services/validation.js`): regex для email, длина ≥ 8, `/\d/` для цифры, `/[^A-Za-z0-9]/` для спецсимвола, совпадение паролей.
- Ошибки Firebase (`auth/email-already-in-use` и т.д.) переводятся в понятный текст.
- **Безопасность**: protected route в React — это только UI. Настоящая защита — **Firestore Security Rules**
  (`request.auth.uid == userId`): чужие `users/A/...` не прочитать даже напрямую через API. Профили и планы ещё и валидируются на сервере.

## 7. State management

- **Глобальное (Context)**: `AuthContext` (user, loading, login/logout) и `FavoritesContext` (сохранённые нужны
  одновременно в навбаре, на карточках, на деталях и на странице Saved).
- **Локальное (useState)**: значения форм, ошибки, «Saving…», сообщения, переключатель уровня на дашборде, выбранный профиль в панели плана.
- **Почему Context, а не Redux**: глобального состояния мало. Context + custom hooks проще.
- `useMemo`: статистика дашборда, preview плана, `value` контекстов, summary планов.
- `useCallback`: функции в контекстах и хуках (`toggleFavorite`, `create`, `toggle`) и `refetch`.
- Без дублирования: счётчик сохранённых — это `favorites.length`, а readiness хранится в плане и пересчитывается при каждом изменении.

### Custom hooks (нужно минимум 3, их 10)
| Хук | Для чего |
|---|---|
| `useDebounce` | debounce |
| `useFetch`, `useCareers / useCareer / useAllCareers` | загрузка данных (loading / error / data) |
| `useCareerFilters` | фильтры в URL |
| `useSkillProfiles` | CRUD профилей |
| `usePlans` | бизнес: создать план, отметить навык, удалить, summary |
| `useFavorites` | сохранённые |
| `useDashboardStats` | вычисления (useMemo) |
| `useOnlineStatus` | online / offline |

## 8. Бизнес-фича: план перехода (`services/planning.js`, `services/plansService.js`)

```
haveSkills = навыки профессии, которые уже есть в профиле (без учёта регистра)
steps      = недостающие навыки → [{ skill, done: false }]
readiness  = (have + done) / все навыки профессии × 100
weeksLeft  = оставшиеся шаги × 40 часов / hoursPerWeek  (округление вверх)
status     = 100% → Ready, хотя бы один шаг done → In progress, иначе Not started
```
- `createPlan`: проверяет, нет ли уже плана (id документа = careerId, один план на профессию), считает план и сохраняет в Firestore.
- `toggleStep`: меняет `done` у навыка, пересчитывает readiness, weeksLeft и status, делает `updateDoc`.
- Результат виден сразу: прогресс-бар и чек-лист в панели, бейдж на карточке в списке, профиль, дашборд («My plans by status»).
- Почему это не «простой toggle»: операция связывает две сущности (профиль + профессия), считает новые данные,
  сохраняет их и меняет их при прогрессе.

## 9. PWA и офлайн (`public/sw.js`, `manifest.webmanifest`)

- **Manifest**: name, short_name, иконки 192/512, `display: standalone`, theme color. Благодаря этому приложение устанавливается.
- **Регистрация**: `components/PwaStatus.jsx` → `navigator.serviceWorker.register('sw.js')`.
- **install**: кладёт в кэш app shell (index.html, manifest, иконки, careers.json) и **все JS/CSS-чанки** из
  `asset-manifest.json` (его генерирует Vite). Поэтому ленивые страницы тоже работают офлайн.
- **activate**: удаляет кэши со старой `VERSION` — это **инвалидация кэша**. Сейчас `v7`: при каждом большом обновлении
  (смена темы, новый дизайн) я поднимал версию, и старые кэши удалялись. Новый SW ждёт, появляется кнопка «Update», дальше `skipWaiting()` и перезагрузка.
- **Стратегии**:
  - навигация: сначала сеть, офлайн — закэшированный `index.html`;
  - `api/careers.json`: **network-first** (свежие данные онлайн, кэш офлайн);
  - остальные свои файлы: **cache-first** (у них хеш в имени, они не меняются).
  - Запросы к Firebase SW не трогает: у Firestore свой офлайн-кэш (`persistentLocalCache`, IndexedDB).
- **Offline page** `/offline` + показ через ErrorBoundary, кнопка Retry. **Индикатор** Online/Offline — `useOnlineStatus`.

## 10. Дизайн

Визуальный стиль взят из нашего проекта **Trustable**: светлый лавандовый фон, тёмно-сливовый текст, фиолетовый акцент
`#6d4ee0`, заголовки с засечками, белые карточки с мягкой тенью, сиреневые «пилюли»-бейджи и одна тёмная сливовая
карточка для главного числа (как на слайдах Trustable). На фоне зафиксированы полупрозрачные хромированные фигуры
Trustable (`public/images/bg`, `body::before / ::after`, `opacity: .22`). Логотип — фиолетовая сфера с градиентом.

**Фото**: 24 фотографии с Wikimedia Commons под свободными лицензиями (CC BY / CC BY-SA), по 3 на каждую область —
у уровней Entry / Middle / Senior разные фото. Лежат в `public/images/careers`, привязка к областям — в
`src/categoryTheme.js` (`photoOf(category, level)`), авторы и лицензии — `src/photoCredits.json`, выводятся на странице About.
Фото из `public/`, поэтому Service Worker кэширует их стратегией cache-first, и они видны офлайн.

Элементы: коллаж фото на главной с тёмной карточкой «48%», плитки областей с фото, блок «Most at risk / Safest»,
полукруглая шкала **RiskGauge** (SVG, стрелка считается через cos/sin), **SkillPath** — план как цепочка навыков.
Цвета риска как в графиках Trustable: серо-сливовый (Low), оранжевый (Medium), красный (High).

## 11. Вероятные вопросы

- **Virtual DOM / reconciliation?** React строит дерево объектов, сравнивает новое со старым и меняет в DOM только отличия.
- **Зачем `key`?** Чтобы React сопоставлял элементы списка между рендерами. Индекс в роли key ломается при удалении или сортировке.
- **Когда вызывается cleanup в useEffect?** Перед следующим запуском эффекта и при размонтировании. У меня это abort, clearTimeout, отписка `onSnapshot`.
- **Почему эффекты запускаются дважды в StrictMode?** В dev React делает mount → unmount → mount, чтобы проверить cleanup.
- **useMemo vs useCallback?** useMemo кэширует значение, useCallback — функцию.
- **Context vs props drilling?** Context даёт данные любому вложенному компоненту. Минус: перерисовываются все потребители, поэтому value обёрнут в useMemo.
- **Promise, async/await, event loop?** Promise — будущий результат. `await` приостанавливает функцию, не блокируя поток. Промисы — microtasks, они выполняются раньше setTimeout.
- **Promise.all** — использую при переносе гостевых сохранений в аккаунт.
- **AbortController?** `controller.abort()` отклоняет промис с `AbortError`, который я игнорирую.
- **Debounce vs throttle?** Debounce — выполнить после паузы, throttle — не чаще одного раза в N мс.
- **Где токен?** Firebase SDK хранит его в IndexedDB, обновляет и отправляет с каждым запросом. В rules он доступен как `request.auth`.
- **Что если ответы придут в обратном порядке?** Старый запрос уже отменён или помечен `ignore`, поэтому в state он не попадёт.
- **Как работает lazy?** `import()` возвращает Promise модуля. `React.lazy` приостанавливает рендер, пока модуль не загрузится, а `Suspense` показывает fallback.
- **Controlled input?** Значение хранится в state (`value` + `onChange`), так сделаны все формы.

### Возможный live coding
- Новый фильтр (например, по AI-инструменту): `tool` в `defaultFilters` (`useCareerFilters`), select в `Filters.jsx`,
  строка `if (tool) result = result.filter(c => c.aiTools.includes(tool))` в `listCareers`.
- Новая сортировка (например, по времени обучения): строка в `SORTS` (`constants.js`) и ветка в `sort` в `careersApi.js`.
- Новое поле профиля (например, `city`): форма `SkillProfileForm`, `toData` в `profilesService`, валидация.
- Поменять формулу: например, 60 часов на навык — `HOURS_PER_SKILL` в `planning.js`.
- Хук `useLocalStorage(key, initial)` или `useToggle`.
- Новая статистика на дашборде: посчитать в `useDashboardStats` и вывести `<StatCard/>`.

---

## Смена темы (светлая / тёмная)

**Что видно:** в шапке есть кнопка «Dark» / «Light». После нажатия меняются цвета всего сайта. Выбор запоминается, после перезагрузки тема остаётся.

**Как устроено (3 части):**

1. **Хук `src/hooks/useTheme.js`**
   ```js
   const [theme, setTheme] = useState(() => readJSON('theme', 'light'))   // начальное значение из localStorage
   useEffect(() => {
     document.documentElement.dataset.theme = theme   // <html data-theme="dark">
     writeJSON('theme', theme)                         // сохранить выбор
   }, [theme])
   const toggleTheme = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), [])
   ```
   - `useState(() => ...)` — ленивая инициализация: localStorage читается один раз, при первом рендере.
   - `useEffect` — побочный эффект (меняем DOM вне React и пишем в хранилище), запускается при смене `theme`.
   - `useCallback` — функция не пересоздаётся на каждом рендере.
   - localStorage вызывается не напрямую, а через `services/storage.js` (по требованию: в UI-компонентах прямого доступа нет).

2. **Кнопка в `NavBar.jsx`**: `const { theme, toggleTheme } = useTheme()` и `<button onClick={toggleTheme}>`.

3. **CSS (`styles.css`)**: все цвета заданы переменными в `:root` (`--bg`, `--surface`, `--ink`, `--violet`…). Блок `[data-theme='dark'] { ... }` даёт им тёмные значения. Компоненты ничего не знают о теме: они используют `var(--bg)`, а браузер подставляет нужное значение.

**Вопросы:**
- *Почему не Context?* Тема нужна только кнопке в шапке, а сами цвета меняет CSS. Глобальное состояние React здесь не нужно: это настройка интерфейса, а переключение делает атрибут на `<html>`. Если бы теме понадобились другие компоненты, хук стоило бы обернуть в `ThemeContext`.
- *Где хранится?* В localStorage под ключом `theme`. Это настройка этого браузера, поэтому в Firestore её не сохраняем.
- *Почему CSS-переменные?* Тема переключается одной строкой (меняется атрибут), без перерисовки компонентов и без дублирования стилей.
