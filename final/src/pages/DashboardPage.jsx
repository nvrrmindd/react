import { useState } from 'react'
import { Link } from 'react-router'
import { useAllJobs } from '../hooks/useJobs'
import useApplications from '../hooks/useApplications'
import useDashboardStats from '../hooks/useDashboardStats'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/StatCard'
import Breakdown from '../components/Breakdown'
import StatusMessage from '../components/StatusMessage'
import { LEVELS } from '../constants'

export default function DashboardPage() {
  const { user } = useAuth()
  const { data: jobs, loading, error, refetch } = useAllJobs()
  const { applications, summary } = useApplications()
  const [level, setLevel] = useState('') // local UI state: only this page needs it
  const stats = useDashboardStats(jobs, applications, level)

  if (error) return <StatusMessage type="error" text={error.message} onRetry={refetch} />
  if (loading || !stats) return <StatusMessage type="loading" text="Calculating statistics…" />

  const lvl = level ? `&level=${level}` : ''

  return (
    <section>
      <h1>Dashboard</h1>
      <p className="muted">Calculated from all jobs in the API and your applications. Click a row to open matching jobs.</p>

      <div className="segmented" role="group" aria-label="Filter by level">
        {['', ...LEVELS].map((l) => (
          <button key={l} className={l === level ? 'active' : ''} onClick={() => setLevel(l)} aria-pressed={l === level}>
            {l || 'All levels'}
          </button>
        ))}
      </div>

      {stats.total === 0 ? (
        <StatusMessage type="empty" text="No jobs for this level." />
      ) : (
        <>
          <div className="stats">
            <StatCard label="Jobs" value={stats.total}>
              <Link to={`/jobs?${lvl.slice(1)}`}>Open list →</Link>
            </StatCard>
            <StatCard label="Average salary" value={`$${stats.avgSalary.toLocaleString()}`}>
              <Link to={`/jobs?minSalary=${stats.avgSalary >= 2000 ? 2000 : 1000}${lvl}`}>Well paid →</Link>
            </StatCard>
            <StatCard label="Low AI risk" value={`${stats.lowRiskPercent}%`}>
              <Link to={`/jobs?aiRisk=Low${lvl}`}>Safest jobs →</Link>
            </StatCard>
            <StatCard label="Remote jobs" value={stats.remote}>
              <Link to={`/jobs?city=Remote${lvl}`}>Remote jobs →</Link>
            </StatCard>
            {user && (
              <StatCard label="My applications · avg match" value={`${summary.active} · ${summary.avgScore}%`}>
                <Link to="/profile">{summary.interviews} interviews →</Link>
              </StatCard>
            )}
          </div>

          <div className="breakdowns">
            <Breakdown title="By AI risk" rows={stats.byRisk} linkFor={(r) => `/jobs?aiRisk=${r}${lvl}`} />
            <Breakdown title="By city" rows={stats.byCity} linkFor={(c) => `/jobs?city=${c}${lvl}`} />
            <Breakdown title="By employment type" rows={stats.byType} linkFor={(t) => `/jobs?type=${t}${lvl}`} />
            {user ? (
              <Breakdown title="My applications by status" rows={stats.applicationsByStatus} />
            ) : (
              <div className="breakdown">
                <h3>My applications</h3>
                <p className="muted small"><Link to="/login">Log in</Link> to see your application statistics.</p>
              </div>
            )}
            <div className="breakdown">
              <h3>Top 5 by salary</h3>
              <ol className="top-list">
                {stats.topPaid.map((job) => (
                  <li key={job.id}>
                    <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                    <span className="muted small"> · {job.company} · ${job.salary.toLocaleString()}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
