import { useMemo } from 'react'

function countBy(list, getKey) {
  const counts = {}
  for (const item of list) {
    const key = getKey(item)
    counts[key] = (counts[key] || 0) + 1
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

/** Calculates dashboard numbers. useMemo -> recalculated only when inputs change. */
export default function useDashboardStats(jobs, applications, level) {
  return useMemo(() => {
    if (!jobs) return null
    const list = level ? jobs.filter((j) => j.level === level) : jobs
    if (list.length === 0) return { total: 0 }

    const avgSalary = Math.round(list.reduce((sum, j) => sum + j.salary, 0) / list.length)
    const lowRisk = list.filter((j) => j.aiRisk === 'Low').length
    const remote = list.filter((j) => j.city === 'Remote').length
    const topPaid = [...list].sort((a, b) => b.salary - a.salary).slice(0, 5)

    return {
      total: list.length,
      avgSalary,
      lowRiskPercent: Math.round((lowRisk / list.length) * 100),
      remote,
      topPaid,
      byRisk: countBy(list, (j) => j.aiRisk),
      byCity: countBy(list, (j) => j.city),
      byType: countBy(list, (j) => j.employmentType),
      applicationsByStatus: countBy(applications, (a) => a.status),
    }
  }, [jobs, applications, level])
}
