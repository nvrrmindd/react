import { useMemo } from 'react'

function countBy(list, getKey) {
  const counts = {}
  for (const item of list) {
    const key = getKey(item)
    counts[key] = (counts[key] || 0) + 1
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

function averageBy(list, getKey, getValue) {
  const groups = {}
  for (const item of list) {
    const key = getKey(item)
    groups[key] = groups[key] || []
    groups[key].push(getValue(item))
  }
  return Object.entries(groups)
    .map(([key, values]) => [key, Math.round(values.reduce((s, v) => s + v, 0) / values.length)])
    .sort((a, b) => b[1] - a[1])
}

/** Calculates dashboard numbers. useMemo -> recalculated only when inputs change. */
export default function useDashboardStats(careers, plans, level) {
  return useMemo(() => {
    if (!careers) return null
    const list = level ? careers.filter((c) => c.level === level) : careers
    if (list.length === 0) return { total: 0 }

    const avg = (getValue) => Math.round(list.reduce((sum, c) => sum + getValue(c), 0) / list.length)
    const highRisk = list.filter((c) => c.aiRisk === 'High').length

    return {
      total: list.length,
      avgSalary: avg((c) => c.salary),
      avgAutomation: avg((c) => c.automationPercent),
      highRiskPercent: Math.round((highRisk / list.length) * 100),
      growing: list.filter((c) => c.growthForecast > 0).length,
      topGrowth: [...list].sort((a, b) => b.growthForecast - a.growthForecast).slice(0, 5),
      byRisk: countBy(list, (c) => c.aiRisk),
      automationByCategory: averageBy(list, (c) => c.category, (c) => c.automationPercent),
      byDemand: countBy(list, (c) => c.demand),
      plansByStatus: countBy(plans, (p) => p.status),
    }
  }, [careers, plans, level])
}
