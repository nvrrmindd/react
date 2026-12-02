/**
 * Business logic of the custom feature: "Transition plan".
 * Pure functions (no React, no Firebase) — easy to test and explain.
 *
 * Compare a skill profile with a career:
 *   haveSkills  — career skills the person already has
 *   steps       — missing skills, each one is a step { skill, done }
 *
 * Progress:
 *   readiness = (have + done steps) / all career skills * 100
 *   weeksLeft = remaining steps * 40 hours / hoursPerWeek   (rounded up)
 *   status    = 'Ready' (100%) | 'In progress' (at least one step done) | 'Not started'
 */

export const HOURS_PER_SKILL = 40

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()

export function compareSkills(career, profile) {
  const haveSkills = career.skills.filter((s) => profile.skills.some((p) => same(p, s)))
  const missing = career.skills.filter((s) => !haveSkills.includes(s))
  return { haveSkills, steps: missing.map((skill) => ({ skill, done: false })) }
}

export function calculateProgress(haveSkills, steps, hoursPerWeek) {
  const doneCount = steps.filter((s) => s.done).length
  const total = haveSkills.length + steps.length
  const readiness = total ? Math.round(((haveSkills.length + doneCount) / total) * 100) : 100
  const remaining = steps.length - doneCount
  const weeksLeft = Math.ceil((remaining * HOURS_PER_SKILL) / Math.max(hoursPerWeek, 1))
  const status = readiness === 100 ? 'Ready' : doneCount > 0 ? 'In progress' : 'Not started'
  return { readiness, weeksLeft, status }
}

/** Preview + data for a new plan. */
export function buildPlan(career, profile) {
  const { haveSkills, steps } = compareSkills(career, profile)
  return { haveSkills, steps, ...calculateProgress(haveSkills, steps, profile.hoursPerWeek) }
}

/** Mark one step as done / not done and recalculate. */
export function toggleStepInPlan(plan, skill) {
  const steps = plan.steps.map((s) => (s.skill === skill ? { ...s, done: !s.done } : s))
  return { steps, ...calculateProgress(plan.haveSkills, steps, plan.hoursPerWeek) }
}
