/**
 * Fake Careers API (primary entity).
 *
 * Works like a small REST server: you pass a URL with query parameters,
 * it returns a Promise after a random delay (300–900 ms).
 * Seed data (120 careers) is downloaded once over HTTP from /api/careers.json,
 * so the service worker can cache it (network-first) for offline use.
 *
 * Career model:
 * {
 *   id: number, title: string,
 *   category: 'IT' | 'Data & AI' | 'Design' | 'Marketing' | 'Finance' | 'Healthcare' | 'Education' | 'Operations',
 *   level: 'Entry' | 'Middle' | 'Senior',
 *   salary: number (USD / month),
 *   aiRisk: 'Low' | 'Medium' | 'High',
 *   automationPercent: number (0–100, share of routine tasks AI can already do),
 *   growthForecast: number (% change of demand in 5 years, can be negative),
 *   demand: 'Low' | 'Medium' | 'High',
 *   format: 'Office' | 'Hybrid' | 'Remote',
 *   learnMonths: number, minExperience: number (years),
 *   skills: string[], aiTools: string[], description: string
 * }
 *
 * Endpoints:
 *   GET /careers?search=&category=&level=&aiRisk=&demand=&format=&minSalary=&sort=&page=&pageSize=
 *       -> { items: Career[], total, page, pageSize, totalPages }
 *   GET /careers/:id -> Career   (404 error if the id does not exist)
 *   GET /careers/all -> Career[] (for the dashboard)
 */

const riskOrder = { Low: 1, Medium: 2, High: 3 }
const CACHE_TTL = 60_000 // in-memory cache lives 1 minute

let datasetPromise = null
const cache = new Map() // url -> { time, data }

function loadDataset() {
  if (!datasetPromise) {
    datasetPromise = fetch(import.meta.env.BASE_URL + 'api/careers.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Server error ${res.status}`)
        return res.json()
      })
      .catch((error) => {
        datasetPromise = null // allow retry next time
        if (!navigator.onLine) throw new Error('You are offline and careers are not cached yet.')
        throw error
      })
  }
  return datasetPromise
}

function delay(signal) {
  const ms = 300 + Math.random() * 600 // random delay -> responses can come back out of order
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Request aborted', 'AbortError'))
    })
  })
}

function httpError(status, message) {
  const error = new Error(message)
  error.status = status
  return error
}

// ---- "server side" handlers ----

function listCareers(careers, params) {
  const search = (params.get('search') || '').trim().toLowerCase()
  const exact = ['category', 'level', 'aiRisk', 'demand', 'format'] // 5 exact-match filters
  const minSalary = Number(params.get('minSalary')) || 0
  const sort = params.get('sort') || 'growth'
  const pageSize = Math.min(Math.max(Number(params.get('pageSize')) || 9, 1), 50)
  const page = Math.max(Number(params.get('page')) || 1, 1)

  let result = careers
  if (search) {
    result = result.filter((c) =>
      [c.title, c.category, ...c.skills].some((text) => text.toLowerCase().includes(search))
    )
  }
  for (const key of exact) {
    const value = params.get(key)
    if (value) result = result.filter((c) => c[key] === value)
  }
  if (minSalary) result = result.filter((c) => c.salary >= minSalary)

  result = [...result].sort((a, b) => {
    if (sort === 'salary-desc') return b.salary - a.salary
    if (sort === 'salary-asc') return a.salary - b.salary
    if (sort === 'title') return a.title.localeCompare(b.title) || a.id - b.id
    if (sort === 'risk') return riskOrder[a.aiRisk] - riskOrder[b.aiRisk] || a.automationPercent - b.automationPercent
    return b.growthForecast - a.growthForecast || a.id - b.id
  })

  const total = result.length
  return {
    items: result.slice((page - 1) * pageSize, page * pageSize),
    total,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(total / pageSize), 1),
  }
}

async function handle(url) {
  const [path, query = ''] = url.split('?')
  const careers = await loadDataset()

  if (path === '/careers') return listCareers(careers, new URLSearchParams(query))
  if (path === '/careers/all') return careers

  const match = path.match(/^\/careers\/(\w+)$/)
  if (match) {
    const career = careers.find((c) => c.id === Number(match[1]))
    if (!career) throw httpError(404, `Career #${match[1]} not found`)
    return career
  }
  throw httpError(404, 'Unknown endpoint')
}

/** fake fetch: request('/careers?level=Senior&page=2', { signal }) */
async function request(url, { signal } = {}) {
  const cached = cache.get(url)
  if (cached && Date.now() - cached.time < CACHE_TTL) return cached.data // cache hit -> no request

  await delay(signal)
  const data = await handle(url)
  cache.set(url, { time: Date.now(), data })
  return data
}

// ---- public API used by hooks ----

export function buildQuery(filters) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== '' && value != null) params.set(key, value)
  }
  return params.toString()
}

export const careersApi = {
  list: (filters, signal) => request('/careers?' + buildQuery(filters), { signal }),
  getById: (id, signal) => request(`/careers/${id}`, { signal }),
  getAll: (signal) => request('/careers/all', { signal }),
  clearCache: () => cache.clear(),
}
