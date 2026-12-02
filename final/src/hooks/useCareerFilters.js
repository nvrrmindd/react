import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'

export const defaultFilters = {
  search: '',
  category: '',
  level: '',
  aiRisk: '',
  demand: '',
  format: '',
  minSalary: '',
  sort: 'growth',
  page: 1,
  pageSize: 9,
}

/**
 * Search, filters, sorting and pagination live in the URL (useSearchParams).
 * -> survive page refresh, Back/Forward buttons, can be shared as a link.
 */
export default function useCareerFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo(() => {
    const result = {}
    for (const key in defaultFilters) {
      result[key] = searchParams.get(key) ?? defaultFilters[key]
    }
    result.page = Number(result.page) || 1
    result.pageSize = Number(result.pageSize) || defaultFilters.pageSize
    return result
  }, [searchParams])

  /** changes = { level: 'Senior' }. Any change except page resets page to 1. */
  const updateFilters = useCallback(
    (changes) => {
      const next = { ...filters, ...changes }
      if (!('page' in changes)) next.page = 1
      const params = {}
      for (const key in next) {
        if (String(next[key]) !== String(defaultFilters[key])) params[key] = String(next[key])
      }
      setSearchParams(params)
    },
    [filters, setSearchParams]
  )

  const resetFilters = useCallback(() => setSearchParams({}), [setSearchParams])

  return { filters, updateFilters, resetFilters }
}
