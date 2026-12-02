import { useCallback } from 'react'
import useFetch from './useFetch'
import { buildJobsQuery, jobsApi } from '../services/jobsApi'

/** Page of jobs for the list. Key = query string -> same filters = no new request. */
export function useJobs(filters) {
  const fetcher = useCallback((signal) => jobsApi.list(filters, signal), [filters])
  return useFetch(fetcher, buildJobsQuery(filters))
}

/** One job by id (details page). */
export function useJob(id) {
  const fetcher = useCallback((signal) => jobsApi.getById(id, signal), [id])
  return useFetch(fetcher, `job-${id}`)
}

/** All jobs (dashboard statistics). */
export function useAllJobs() {
  return useFetch(jobsApi.getAll, 'jobs-all')
}
