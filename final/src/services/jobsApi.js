/**
 * Fake Jobs API (primary entity).
 *
 * Works like a small REST server: you pass a URL with query parameters,
 * it returns a Promise after a random delay (300–900 ms).
 * Seed data (120 jobs) is downloaded once over HTTP from /api/jobs.json,
 * so the service worker can cache it (network-first) for offline use.
 *
 * Job model:
 * {
 *   id: number, title: string, company: string, city: string,
 *   level: 'Junior' | 'Middle' | 'Senior',
 *   employmentType: 'Full-time' | 'Part-time' | 'Contract',
 *   salary: number (USD / month), aiRisk: 'Low' | 'Medium' | 'High',
 *   aiTools: string[], skills: string[], minExperience: number (years),
 *   postedAt: 'YYYY-MM-DD', description: string
 * }
 *
 * Endpoints:
 *   GET /jobs?search=&level=&aiRisk=&city=&type=&minSalary=&sort=&page=&pageSize=
 *       -> { items: Job[], total: number, page: number, pageSize: number, totalPages: number }
 *   GET /jobs/:id -> Job   (404 error if the id does not exist)
 *   GET /jobs/all -> Job[] (for the dashboard)
 */

const riskOrder = { Low: 1, Medium: 2, High: 3 }
const CACHE_TTL = 60_000 // in-memory cache lives 1 minute

let datasetPromise = null
const cache = new Map() // url -> { time, data }

function loadDataset() {
  if (!datasetPromise) {
    datasetPromise = fetch(import.meta.env.BASE_URL + 'api/jobs.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Server error ${res.status}`)
        return res.json()
      })
      .catch((error) => {
        datasetPromise = null // allow retry next time
        if (!navigator.onLine) throw new Error('You are offline and jobs are not cached yet.')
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

function listJobs(jobs, params) {
  const search = (params.get('search') || '').trim().toLowerCase()
  const level = params.get('level')
  const aiRisk = params.get('aiRisk')
  const city = params.get('city')
  const type = params.get('type')
  const minSalary = Number(params.get('minSalary')) || 0
  const sort = params.get('sort') || 'newest'
  const pageSize = Math.min(Math.max(Number(params.get('pageSize')) || 9, 1), 50)
  const page = Math.max(Number(params.get('page')) || 1, 1)

  let result = jobs
  if (search) {
    result = result.filter((j) =>
      [j.title, j.company, ...j.skills].some((text) => text.toLowerCase().includes(search))
    )
  }
  if (level) result = result.filter((j) => j.level === level)
  if (aiRisk) result = result.filter((j) => j.aiRisk === aiRisk)
  if (city) result = result.filter((j) => j.city === city)
  if (type) result = result.filter((j) => j.employmentType === type)
  if (minSalary) result = result.filter((j) => j.salary >= minSalary)

  result = [...result].sort((a, b) => {
    if (sort === 'salary-desc') return b.salary - a.salary
    if (sort === 'salary-asc') return a.salary - b.salary
    if (sort === 'title') return a.title.localeCompare(b.title)
    if (sort === 'risk') return riskOrder[a.aiRisk] - riskOrder[b.aiRisk]
    return b.postedAt.localeCompare(a.postedAt) || b.id - a.id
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
  const jobs = await loadDataset()

  if (path === '/jobs') return listJobs(jobs, new URLSearchParams(query))
  if (path === '/jobs/all') return jobs

  const match = path.match(/^\/jobs\/(\w+)$/)
  if (match) {
    const job = jobs.find((j) => j.id === Number(match[1]))
    if (!job) throw httpError(404, `Job #${match[1]} not found`)
    return job
  }
  throw httpError(404, 'Unknown endpoint')
}

/** fake fetch: request('/jobs?level=Senior&page=2', { signal }) */
async function request(url, { signal } = {}) {
  const cached = cache.get(url)
  if (cached && Date.now() - cached.time < CACHE_TTL) return cached.data // cache hit -> no request

  await delay(signal)
  const data = await handle(url)
  cache.set(url, { time: Date.now(), data })
  return data
}

// ---- public API used by hooks ----

export function buildJobsQuery(filters) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== '' && value != null) params.set(key, value)
  }
  return params.toString()
}

export const jobsApi = {
  list: (filters, signal) => request('/jobs?' + buildJobsQuery(filters), { signal }),
  getById: (id, signal) => request(`/jobs/${id}`, { signal }),
  getAll: (signal) => request('/jobs/all', { signal }),
  clearCache: () => cache.clear(),
}
