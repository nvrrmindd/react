import useCareerFilters from '../hooks/useCareerFilters'
import { useCareers } from '../hooks/useCareers'
import usePlans from '../hooks/usePlans'
import Filters from '../components/Filters'
import CareerCard from '../components/CareerCard'
import Pagination from '../components/Pagination'
import StatusMessage from '../components/StatusMessage'

export default function CareersPage() {
  const { filters, updateFilters, resetFilters } = useCareerFilters()
  const { data, loading, error, refetch } = useCareers(filters)
  const { getPlan } = usePlans()

  return (
    <section>
      <header className="page-intro">
        <h1>Careers</h1>
        <p className="muted">120 careers with an estimate of how much of the work AI can already do.</p>
      </header>
      <Filters filters={filters} onChange={updateFilters} onReset={resetFilters} />

      {error && <StatusMessage type="error" text={error.message} onRetry={refetch} />}
      {!error && !data && loading && <StatusMessage type="loading" text="Loading careers…" />}

      {data && !error && (
        <>
          <p className="muted small results-line">
            {data.total} careers found {loading && <span className="inline-spinner" aria-label="Updating" />}
          </p>
          {data.items.length === 0 ? (
            <StatusMessage type="empty" text="Nothing matches these filters. Try resetting them." />
          ) : (
            <div className={`grid${loading ? ' is-loading' : ''}`}>
              {data.items.map((career) => (
                <CareerCard key={career.id} career={career} plan={getPlan(career.id)} />
              ))}
            </div>
          )}
          <Pagination page={data.page} totalPages={data.totalPages} pageSize={filters.pageSize} onChange={updateFilters} />
        </>
      )}
    </section>
  )
}
