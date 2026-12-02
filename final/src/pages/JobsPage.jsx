import useJobFilters from '../hooks/useJobFilters'
import { useJobs } from '../hooks/useJobs'
import useApplications from '../hooks/useApplications'
import Filters from '../components/Filters'
import JobCard from '../components/JobCard'
import Pagination from '../components/Pagination'
import StatusMessage from '../components/StatusMessage'

export default function JobsPage() {
  const { filters, updateFilters, resetFilters } = useJobFilters()
  const { data, loading, error, refetch } = useJobs(filters)
  const { getApplication } = useApplications()

  return (
    <section>
      <h1>Jobs</h1>
      <Filters filters={filters} onChange={updateFilters} onReset={resetFilters} />

      {error && <StatusMessage type="error" text={error.message} onRetry={refetch} />}
      {!error && !data && loading && <StatusMessage type="loading" text="Loading jobs…" />}

      {data && !error && (
        <>
          <p className="muted small results-line">
            {data.total} jobs found {loading && <span className="inline-spinner" aria-label="Updating" />}
          </p>
          {data.items.length === 0 ? (
            <StatusMessage type="empty" text="No jobs match your filters. Try to reset them." />
          ) : (
            <div className={`grid${loading ? ' is-loading' : ''}`}>
              {data.items.map((job) => (
                <JobCard key={job.id} job={job} application={getApplication(job.id)} />
              ))}
            </div>
          )}
          <Pagination page={data.page} totalPages={data.totalPages} pageSize={filters.pageSize} onChange={updateFilters} />
        </>
      )}
    </section>
  )
}
