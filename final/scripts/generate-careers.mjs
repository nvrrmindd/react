// Generates public/api/careers.json — seed data for the Fake Careers API.
// 40 professions x 3 levels = 120 careers.   Run: npm run seed
import { writeFileSync } from 'node:fs'

// [title, category, automation % (middle level), base salary $/month (middle), 5-year growth %, skills]
const professions = [
  ['Frontend Developer', 'IT', 45, 1500, 8, ['JavaScript', 'React', 'CSS', 'Git', 'Testing']],
  ['Backend Developer', 'IT', 40, 1700, 10, ['Node.js', 'SQL', 'REST', 'Docker', 'Git']],
  ['Manual QA Tester', 'IT', 70, 900, -25, ['Test cases', 'Bug reports', 'Attention to detail', 'Jira', 'Excel']],
  ['QA Automation Engineer', 'IT', 45, 1500, 12, ['JavaScript', 'Playwright', 'CI/CD', 'Git', 'Test cases']],
  ['DevOps Engineer', 'IT', 30, 2100, 18, ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS']],
  ['Cybersecurity Analyst', 'IT', 25, 2000, 30, ['Networks', 'Linux', 'Pentesting', 'Python', 'Incident response']],
  ['IT Support Specialist', 'IT', 65, 700, -20, ['Customer service', 'Windows', 'Networks', 'Troubleshooting', 'Jira']],
  ['Mobile Developer', 'IT', 40, 1600, 9, ['JavaScript', 'React Native', 'Git', 'REST', 'Testing']],
  ['Data Analyst', 'Data & AI', 50, 1300, 10, ['SQL', 'Excel', 'Python', 'Power BI', 'Statistics']],
  ['Data Scientist', 'Data & AI', 30, 2200, 25, ['Python', 'Statistics', 'SQL', 'Machine learning', 'Pandas']],
  ['ML Engineer', 'Data & AI', 20, 2600, 40, ['Python', 'Machine learning', 'PyTorch', 'Docker', 'MLOps']],
  ['AI Product Manager', 'Data & AI', 20, 2400, 35, ['Product strategy', 'LLM basics', 'Analytics', 'Communication', 'Roadmaps']],
  ['Prompt Engineer', 'Data & AI', 45, 1500, 15, ['Prompting', 'Writing', 'Python', 'LLM basics', 'Evaluation']],
  ['Data Annotator', 'Data & AI', 60, 600, -10, ['Annotation', 'Writing', 'Critical thinking', 'Prompting', 'Attention to detail']],
  ['UX Designer', 'Design', 35, 1500, 8, ['Figma', 'User research', 'Prototyping', 'Communication', 'Usability testing']],
  ['Graphic Designer', 'Design', 65, 900, -15, ['Photoshop', 'Illustrator', 'Typography', 'Branding', 'Figma']],
  ['Product Designer', 'Design', 30, 1900, 12, ['Figma', 'User research', 'Prototyping', 'Product strategy', 'Design systems']],
  ['Motion Designer', 'Design', 50, 1200, 5, ['After Effects', 'Animation', 'Storytelling', 'Figma', 'Video editing']],
  ['Illustrator', 'Design', 70, 800, -20, ['Illustrator', 'Drawing', 'Storytelling', 'Branding', 'Photoshop']],
  ['Copywriter', 'Marketing', 75, 800, -30, ['Writing', 'SEO', 'Storytelling', 'Editing', 'Research']],
  ['SEO Specialist', 'Marketing', 60, 1000, -15, ['SEO', 'Analytics', 'Writing', 'Google Ads', 'Excel']],
  ['Digital Marketing Manager', 'Marketing', 40, 1500, 6, ['Analytics', 'Google Ads', 'Communication', 'Strategy', 'Content planning']],
  ['SMM Manager', 'Marketing', 55, 900, 2, ['Content planning', 'Writing', 'Analytics', 'Video editing', 'Communication']],
  ['Content Strategist', 'Marketing', 40, 1300, 8, ['Content planning', 'Writing', 'Analytics', 'SEO', 'Strategy']],
  ['Accountant', 'Finance', 75, 1000, -25, ['Excel', 'Accounting', 'Tax law', '1C', 'Attention to detail']],
  ['Financial Analyst', 'Finance', 45, 1700, 7, ['Excel', 'Financial modeling', 'SQL', 'Statistics', 'Communication']],
  ['Bookkeeper', 'Finance', 85, 700, -40, ['Excel', 'Accounting', '1C', 'Data cleaning', 'Attention to detail']],
  ['Risk Manager', 'Finance', 30, 2200, 12, ['Risk analysis', 'Statistics', 'Excel', 'Regulation', 'Communication']],
  ['Auditor', 'Finance', 50, 1600, 0, ['Accounting', 'Regulation', 'Excel', 'Risk analysis', 'Critical thinking']],
  ['Nurse', 'Healthcare', 10, 900, 15, ['Patient care', 'First aid', 'Communication', 'Empathy', 'Medical records']],
  ['Medical Coder', 'Healthcare', 70, 800, -20, ['Medical records', 'ICD coding', 'Attention to detail', 'Excel', 'Data cleaning']],
  ['Physiotherapist', 'Healthcare', 8, 1100, 18, ['Anatomy', 'Patient care', 'Exercise therapy', 'Communication', 'Empathy']],
  ['Health Data Analyst', 'Healthcare', 40, 1400, 20, ['SQL', 'Medical records', 'Python', 'Statistics', 'Excel']],
  ['School Teacher', 'Education', 20, 700, 3, ['Teaching', 'Communication', 'Lesson planning', 'Empathy', 'Classroom management']],
  ['Online Course Creator', 'Education', 40, 1100, 14, ['Teaching', 'Video editing', 'Lesson planning', 'Storytelling', 'Prompting']],
  ['Translator', 'Education', 80, 800, -35, ['Languages', 'Writing', 'Editing', 'Research', 'Attention to detail']],
  ['Data Entry Operator', 'Operations', 90, 450, -45, ['Excel', 'Typing', 'Attention to detail', 'Data cleaning', 'Google Sheets']],
  ['Call Center Operator', 'Operations', 85, 500, -40, ['Customer service', 'Communication', 'CRM', 'Typing', 'Empathy']],
  ['Project Manager', 'Operations', 25, 1800, 9, ['Planning', 'Communication', 'Jira', 'Risk analysis', 'Leadership']],
  ['HR Recruiter', 'Operations', 55, 1000, -5, ['Communication', 'Interviewing', 'LinkedIn', 'CRM', 'Empathy']],
]

const aiToolsByCategory = {
  IT: ['GitHub Copilot', 'Cursor', 'ChatGPT'],
  'Data & AI': ['ChatGPT', 'Claude', 'Jupyter AI'],
  Design: ['Midjourney', 'Figma AI', 'Adobe Firefly'],
  Marketing: ['ChatGPT', 'Jasper', 'Canva Magic'],
  Finance: ['Excel Copilot', 'ChatGPT', 'OCR scanners'],
  Healthcare: ['AI scribes', 'Diagnostic assistants'],
  Education: ['ChatGPT', 'DeepL', 'Khanmigo'],
  Operations: ['AI chatbots', 'ChatGPT', 'Zapier AI'],
}

const humanPart = {
  IT: 'system design, debugging unclear problems and talking to the business',
  'Data & AI': 'asking the right questions and checking that models are correct and fair',
  Design: 'understanding real users and making decisions about taste and brand',
  Marketing: 'strategy, brand voice and understanding the audience',
  Finance: 'judgement, responsibility for numbers and talking to clients',
  Healthcare: 'physical care, empathy and responsibility for patients',
  Education: 'motivation, mentoring and working with people face to face',
  Operations: 'negotiation, leadership and solving non-standard cases',
}

const levels = [
  { name: 'Entry', salary: 0.6, automation: 10, experience: 0, months: 4 },
  { name: 'Middle', salary: 1, automation: 0, experience: 2, months: 9 },
  { name: 'Senior', salary: 1.6, automation: -10, experience: 5, months: 18 },
]

let seed = 7
function rand() {
  seed = (seed * 9301 + 49297) % 233280
  return seed / 233280
}

const clamp = (n, min, max) => Math.min(Math.max(n, min), max)
const riskOf = (p) => (p >= 60 ? 'High' : p >= 35 ? 'Medium' : 'Low')
const demandOf = (g) => (g >= 12 ? 'High' : g >= 0 ? 'Medium' : 'Low')

const careers = []
let id = 1
for (const [title, category, automation, salary, growth, skills] of professions) {
  for (const level of levels) {
    const automationPercent = clamp(automation + level.automation + Math.round(rand() * 6 - 3), 3, 95)
    const growthForecast = growth + Math.round(rand() * 8 - 4)
    const onSite = category === 'Healthcare' || title === 'School Teacher'
    const format = onSite ? 'Office' : ['Office', 'Hybrid', 'Remote'][Math.floor(rand() * 3)]
    const aiRisk = riskOf(automationPercent)
    const tools = aiToolsByCategory[category]
    careers.push({
      id: id++,
      title,
      category,
      level: level.name,
      salary: Math.round((salary * level.salary + rand() * 200) / 50) * 50,
      aiRisk,
      automationPercent,
      growthForecast,
      demand: demandOf(growthForecast),
      format,
      learnMonths: level.months + Math.round(rand() * 4),
      minExperience: level.experience,
      skills: level.name === 'Senior' && !skills.includes('Leadership') ? [...skills, 'Leadership'] : skills,
      aiTools: tools,
      description:
        `${level.name} ${title} (${category}). Tools like ${tools.slice(0, 2).join(' and ')} can already do about ` +
        `${automationPercent}% of the typical routine tasks in this role. What still needs a person: ${humanPart[category]}. ` +
        `Demand over the next 5 years is expected to ${growthForecast >= 0 ? 'grow' : 'fall'} by about ${Math.abs(growthForecast)}%.`,
    })
  }
}

writeFileSync(new URL('../public/api/careers.json', import.meta.url), JSON.stringify(careers))
console.log(`Generated ${careers.length} careers`)
