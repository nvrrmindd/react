// Generates public/api/jobs.json — the seed data (120 vacancies) for the Fake Jobs API.
// Run once: node scripts/generate-jobs.mjs
import { writeFileSync } from 'node:fs'

const titles = [
  'Frontend Developer', 'Backend Developer', 'Full-Stack Developer', 'ML Engineer',
  'Prompt Engineer', 'Data Analyst', 'DevOps Engineer', 'QA Engineer',
  'AI Product Manager', 'Mobile Developer', 'Data Scientist', 'Security Engineer',
  'LLM Ops Engineer', 'UX Designer', 'AI Trainer',
]
const companies = [
  'Kaspi', 'Kolesa Group', 'OpenMind Labs', 'NeuroSoft', 'ByteForge', 'DataWave',
  'CloudNine', 'Halyk Tech', 'PixelPeak', 'AgentWorks', 'Chocofamily', 'SkyNet Solutions',
]
const cities = ['Almaty', 'Astana', 'Shymkent', 'Remote', 'Berlin', 'Dubai']
const levels = ['Junior', 'Middle', 'Senior']
const aiRisks = ['Low', 'Medium', 'High']
const types = ['Full-time', 'Part-time', 'Contract']
const aiTools = ['ChatGPT', 'Claude', 'GitHub Copilot', 'Cursor', 'Midjourney', 'Gemini']
const skillsByTitle = {
  'Frontend Developer': ['React', 'TypeScript', 'CSS', 'Testing'],
  'Backend Developer': ['Node.js', 'PostgreSQL', 'Docker', 'REST'],
  'Full-Stack Developer': ['React', 'Node.js', 'SQL', 'Docker'],
  'ML Engineer': ['Python', 'PyTorch', 'MLOps', 'SQL'],
  'Prompt Engineer': ['Prompting', 'Python', 'Evaluation', 'Writing'],
  'Data Analyst': ['SQL', 'Excel', 'Power BI', 'Python'],
  'DevOps Engineer': ['Kubernetes', 'CI/CD', 'AWS', 'Docker'],
  'QA Engineer': ['Playwright', 'Testing', 'JavaScript', 'CI/CD'],
  'AI Product Manager': ['Roadmaps', 'Analytics', 'LLM basics', 'Communication'],
  'Mobile Developer': ['React Native', 'Kotlin', 'Swift', 'TypeScript'],
  'Data Scientist': ['Python', 'Statistics', 'Pandas', 'SQL'],
  'Security Engineer': ['Pentesting', 'Networks', 'Linux', 'Python'],
  'LLM Ops Engineer': ['RAG', 'Vector DB', 'Python', 'Docker'],
  'UX Designer': ['Figma', 'Research', 'Prototyping', 'Communication'],
  'AI Trainer': ['Writing', 'Annotation', 'Critical thinking', 'Prompting'],
}

let seed = 42
function rand() {
  seed = (seed * 9301 + 49297) % 233280
  return seed / 233280
}
const pick = (arr) => arr[Math.floor(rand() * arr.length)]

const jobs = []
const start = new Date('2026-11-30').getTime()
for (let id = 1; id <= 120; id++) {
  const title = pick(titles)
  const level = pick(levels)
  const base = level === 'Junior' ? 400 : level === 'Middle' ? 1200 : 2500
  const tools = [...new Set([pick(aiTools), pick(aiTools)])]
  const minExperience = level === 'Junior' ? 0 : level === 'Middle' ? 2 : 5
  jobs.push({
    id,
    title,
    company: pick(companies),
    city: pick(cities),
    level,
    employmentType: pick(types),
    salary: base + Math.round(rand() * 20) * 50,
    aiRisk: pick(aiRisks),
    aiTools: tools,
    skills: skillsByTitle[title],
    minExperience,
    postedAt: new Date(start - Math.floor(rand() * 60) * 86400000).toISOString().slice(0, 10),
    description: `We are looking for a ${level} ${title} who is comfortable working side by side with AI tools like ${tools.join(' and ')}. You will use AI to speed up routine work and focus on decisions that still need a human.`,
  })
}

writeFileSync(new URL('../public/api/jobs.json', import.meta.url), JSON.stringify(jobs))
console.log(`Generated ${jobs.length} jobs`)
