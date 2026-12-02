import { useCallback } from 'react'
import useFetch from './useFetch'
import { buildQuery, careersApi } from '../services/careersApi'

/** One page of careers for the list. Key = query string -> same filters = no new request. */
export function useCareers(filters) {
  const fetcher = useCallback((signal) => careersApi.list(filters, signal), [filters])
  return useFetch(fetcher, buildQuery(filters))
}

/** One career by id (details page). */
export function useCareer(id) {
  const fetcher = useCallback((signal) => careersApi.getById(id, signal), [id])
  return useFetch(fetcher, `career-${id}`)
}

/** All careers (dashboard statistics). */
export function useAllCareers() {
  return useFetch(careersApi.getAll, 'careers-all')
}
