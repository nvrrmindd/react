import { useMemo } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useAllCareers } from '../hooks/useCareers'
import useDashboardStats from '../hooks/useDashboardStats'
import RiskGauge from '../components/RiskGauge'
import { CATEGORY_NAMES, photoOf } from '../categoryTheme'

export default function HomePage() {
  const { user } = useAuth()
  const { data: careers } = useAllCareers() // same cached request as the dashboard
  const stats = useDashboardStats(careers, [], '')

  // most / least automatable professions (Middle level only, so titles don't repeat)
  const { atRisk, safe } = useMemo(() => {
    if (!careers) return { atRisk: [], safe: [] }
    const sorted = careers.filter((c) => c.level === 'Middle').sort((a, b) => b.automationPercent - a.automationPercent)
    return { atRisk: sorted.slice(0, 3), safe: sorted.slice(-3).reverse() }
  }, [careers])

  const automationOf = (category) => stats?.automationByCategory?.find(([name]) => name === category)?.[1]

  return (
    <section className="home">
      <div className="home-hero">
        <div className="hero-text">
          <p className="eyebrow accent">Career planning for the AI era</p>
          <h1>Is AI coming for your job? Plan the move before it does.</h1>
          <p className="lead">
            See how much of a profession AI can already do, pick a safer one, compare it with your skills and follow a
            step-by-step plan until you are ready to switch.
          </p>
          <div className="home-links">
            <Link to="/careers?sort=risk" className="btn">Find safer careers</Link>
            {user ? (
              <Link to="/skills" className="btn ghost">My skills</Link>
            ) : (
              <Link to="/signup" className="btn ghost">Create account</Link>
            )}
          </div>
        </div>

        <div className="hero-collage">
          <img src={photoOf('IT', 'Entry')} alt="Students writing code" />
          <img src={photoOf('Healthcare', 'Entry')} alt="A nurse in a hospital" />
          <img src={photoOf('Finance', 'Entry')} alt="A stock exchange trading floor" />
          {stats?.avgAutomation != null && (
            <div className="hero-stat">
              <b>{stats.avgAutomation}%</b>
              <span>of routine tasks AI can already do, on average across 120 careers</span>
            </div>
          )}
        </div>
      </div>

      <div className="section-head">
        <p className="eyebrow accent">Fields</p>
        <h2>Pick a field</h2>
      </div>
      <div className="category-grid">
        {CATEGORY_NAMES.map((name) => (
          <Link key={name} to={`/careers?category=${encodeURIComponent(name)}&sort=risk`} className="category-tile">
            <img src={photoOf(name, 'Middle')} alt="" loading="lazy" />
            <span className="tile-text">
              <b>{name}</b>
              {automationOf(name) != null && <span>AI can do ~{automationOf(name)}%</span>}
            </span>
          </Link>
        ))}
      </div>

      {atRisk.length > 0 && (
        <>
          <div className="section-head">
            <p className="eyebrow accent">Compare</p>
            <h2>Most and least automatable</h2>
          </div>
          <div className="compare">
            <div className="compare-col">
              <h3>Most at risk</h3>
              {atRisk.map((c) => <CompareRow key={c.id} career={c} />)}
            </div>
            <div className="compare-col dark">
              <h3>Safest</h3>
              {safe.map((c) => <CompareRow key={c.id} career={c} />)}
            </div>
          </div>
        </>
      )}

      <div className="section-head">
        <p className="eyebrow accent">How it works</p>
        <h2>Three steps</h2>
      </div>
      <ol className="how">
        <li>
          <b>Check the risk</b>
          <span>120 careers with the share of tasks AI can do, demand forecast and salary.</span>
        </li>
        <li>
          <b>Describe your skills</b>
          <span>Create a skill profile: what you know and how many hours a week you can study.</span>
        </li>
        <li>
          <b>Build a plan</b>
          <span>Get the missing skills as a path. Tick them off and watch your readiness grow.</span>
        </li>
      </ol>
    </section>
  )
}

function CompareRow({ career }) {
  return (
    <Link to={`/careers/${career.id}`} className="compare-row">
      <img src={photoOf(career.category, career.level)} alt="" loading="lazy" />
      <span className="compare-name">
        <b>{career.title}</b>
        <span className="small">
          {career.category} · demand {career.growthForecast >= 0 ? '+' : ''}{career.growthForecast}%
        </span>
      </span>
      <RiskGauge value={career.automationPercent} size={76} label="AI" />
    </Link>
  )
}
