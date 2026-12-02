/**
 * Business logic of the custom feature: "Apply to a job with a resume".
 * Pure functions — easy to test and explain.
 *
 * Match score (0–100):
 *   skills  60 pts — share of the job's skills that the resume has
 *   level   20 pts — same level 20, one level away 10, otherwise 0
 *   salary  20 pts — expected <= job salary: 20, up to 20% higher: 10, otherwise 0
 *
 * Result status:
 *   score >= 70 -> 'Interview'
 *   score >= 40 -> 'Under review'
 *   else        -> 'Rejected'
 */

const levelIndex = { Junior: 0, Middle: 1, Senior: 2 }

export function calculateMatch(job, resume) {
  const resumeSkills = resume.skills.map((s) => s.toLowerCase())
  const matchedSkills = job.skills.filter((s) => resumeSkills.includes(s.toLowerCase()))
  const missingSkills = job.skills.filter((s) => !resumeSkills.includes(s.toLowerCase()))

  const skillsScore = Math.round((matchedSkills.length / job.skills.length) * 60)

  const levelGap = Math.abs(levelIndex[job.level] - levelIndex[resume.level])
  const levelScore = levelGap === 0 ? 20 : levelGap === 1 ? 10 : 0

  const salaryScore =
    resume.expectedSalary <= job.salary ? 20 : resume.expectedSalary <= job.salary * 1.2 ? 10 : 0

  const score = skillsScore + levelScore + salaryScore
  return {
    score,
    status: getStatus(score),
    matchedSkills,
    missingSkills,
    parts: { skills: skillsScore, level: levelScore, salary: salaryScore },
  }
}

export function getStatus(score) {
  if (score >= 70) return 'Interview'
  if (score >= 40) return 'Under review'
  return 'Rejected'
}
