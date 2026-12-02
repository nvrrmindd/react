import { useState } from 'react'
import { Link } from 'react-router'
import { useAllCareers } from '../hooks/useCareers'
import usePlans from '../hooks/usePlans'
import useDashboardStats from '../hooks/useDashboardStats'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/StatCard'
import Breakdown from '../components/Breakdown'
import StatusMessage from '../components/StatusMessage'
import { LEVELS } from '../constants'
import { themeOf } from '../categoryTheme'

const riskColor = { Low: '#1f8a70', Medium: '#f2b134', High: '#e85d3f' }

export default function DashboardPage() {
  const { user } = useAuth()
  const { data: careers, loading, error, refetch } = useAllCareers()
  const { plans, summary } = usePlans()
  const [level, setLevel] = useState('') // local UI state: only this page needs it
  const stats = useDashboardStats(careers, plans, level)

  if (error) return <StatusMessage type="error" text={error.message} onRetry={refetch} />
  if (loading || !stats) return <StatusMessage type="loading" text="Calculating statistics…" />

  // builds a link to the careers list with the current level filter
  const link = (params) => '/careers?' + new URLSearchParams({ ...params, ...(level && { level }) }).toString()

  return (
    <section>
      <header className="page-intro">
        <h1>Dashboard</h1>
        <p className="muted">Calculated from all careers in the API and your plans. Click a row to open those careers.</p>
      </header>

      <div className="segmented" role="group" aria-label="Filter by level">
        {['', ...LEVELS].map((l) => (
          <button key={l} className={l === level ? 'active' : ''} onClick={() => setLevel(l)} aria-pressed={l === level}>
            {l || 'All levels'}
          </button>
        ))}
      </div>

      {stats.total === 0 ? (
        <StatusMessage type="empty" text="No careers for this level." />
      ) : (
        <>
          <div className="stats">
            <StatCard label="Careers" value={stats.total}>
              <Link to={link({})}>Open list →</Link>
            </StatCard>
            <StatCard label="Average share AI can do" value={`${stats.avgAutomation}%`}>
              <Link to={link({ sort: 'risk' })}>Safest first →</Link>
            </StatCard>
            <StatCard label="High AI risk" value={`${stats.highRiskPercent}%`}>
              <Link to={link({ aiRisk: 'High' })}>See them →</Link>
            </StatCard>
            <StatCard label="Growing in demand" value={stats.growing}>
              <Link to={link({ sort: 'growth' })}>By growth →</Link>
            </StatCard>
            <StatCard label="Average salary" value={`$${stats.avgSalary.toLocaleString()}`}>
              <Link to={link({ sort: 'salary-desc' })}>Best paid →</Link>
            </StatCard>
            {user && (
              <StatCard label="My plans · avg readiness" value={`${summary.total} · ${summary.avgReadiness}%`}>
                <Link to="/profile">Open plans →</Link>
              </StatCard>
            )}
          </div>

          <div className="breakdowns">
            <Breakdown
              title="AI automation by field"
              note="Average share of tasks AI can already do"
              rows={stats.automationByCategory}
              max={100}
              suffix="%"
              colorFor={(category) => themeOf(category).color}
              linkFor={(category) => link({ category, sort: 'risk' })}
            />
            <Breakdown title="Careers by AI risk" rows={stats.byRisk} colorFor={(r) => riskColor[r]} linkFor={(aiRisk) => link({ aiRisk })} />
            <Breakdown title="Careers by demand" rows={stats.byDemand} colorFor={(d) => ({ High: '#1f8a70', Medium: '#2f5bd3', Low: '#e85d3f' })[d]} linkFor={(demand) => link({ demand })} />
            {user ? (
              <Breakdown title="My plans by status" rows={stats.plansByStatus} />
            ) : (
              <div className="breakdown">
                <h3>My plans</h3>
                <p className="muted small"><Link to="/login">Log in</Link> to see statistics of your plans.</p>
              </div>
            )}
            <div className="breakdown">
              <h3>Top 5 by growth</h3>
              <ol className="top-list">
                {stats.topGrowth.map((c) => (
                  <li key={c.id}>
                    <Link to={`/careers/${c.id}`}>{c.title}</Link>
                    <span className="muted small"> · {c.level} · +{c.growthForecast}% · {c.automationPercent}% AI</span>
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
