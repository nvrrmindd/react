import { useMemo } from 'react'
import { Link } from 'react-router'
import heroImage from '../assets/illustrations/hero.svg'
import { useAuth } from '../context/AuthContext'
import { useAllCareers } from '../hooks/useCareers'
import useDashboardStats from '../hooks/useDashboardStats'
import Ticker from '../components/Ticker'
import RiskGauge from '../components/RiskGauge'
import { categoryTheme } from '../categoryTheme'

export default function HomePage() {
  const { user } = useAuth()
  const { data: careers } = useAllCareers() // same cached request as the dashboard
  const stats = useDashboardStats(careers, [], '')

  // derived data for the ticker and the "risk vs safe" block (only Middle level, so titles don't repeat)
  const { atRisk, safe, ticker } = useMemo(() => {
    if (!careers) return { atRisk: [], safe: [], ticker: [] }
    const middle = careers.filter((c) => c.level === 'Middle')
    const byAutomation = [...middle].sort((a, b) => b.automationPercent - a.automationPercent)
    const byGrowth = [...middle].sort((a, b) => b.growthForecast - a.growthForecast)
    return {
      atRisk: byAutomation.slice(0, 3),
      safe: byAutomation.slice(-3).reverse(),
      ticker: [
        ...byAutomation.slice(0, 5).map((c) => ({ tone: 'down', text: `${c.title}: AI can do ${c.automationPercent}%` })),
        ...byGrowth.slice(0, 5).map((c) => ({ tone: 'up', text: `${c.title}: demand +${c.growthForecast}%` })),
      ],
    }
  }, [careers])

  const automationOf = (category) => stats?.automationByCategory?.find(([name]) => name === category)?.[1]

  return (
    <section className="home">
      <div className="home-hero">
        <div className="hero-text">
          <span className="sticker tilt-left">AI career check · 2026</span>
          <h1>
            Is AI coming for your job? <mark>Plan the move</mark> before it does.
          </h1>
          <p className="lead">
            See how much of a profession AI can already do, pick a safer one, compare it with your skills and follow a
            step-by-step plan until you are ready to switch.
          </p>
          <div className="home-links">
            <Link to="/careers?sort=risk" className="btn big">Find safer careers →</Link>
            {user ? (
              <Link to="/skills" className="btn ghost big">My skills</Link>
            ) : (
              <Link to="/signup" className="btn ghost big">Create account</Link>
            )}
          </div>
        </div>
        <img src={heroImage} alt="A robot at a desk and a person climbing coloured steps towards a flag" className="hero-art" />
      </div>

      <Ticker items={ticker} />

      <h2 className="section-title">Pick a field</h2>
      <div className="category-grid">
        {Object.entries(categoryTheme).map(([name, theme]) => (
          <Link
            key={name}
            to={`/careers?category=${encodeURIComponent(name)}&sort=risk`}
            className="category-tile"
            style={{ background: theme.color, color: theme.text }}
          >
            <img src={theme.image} alt="" loading="lazy" />
            <span className="tile-name">{name}</span>
            {automationOf(name) != null && <span className="tile-stat">AI can do ~{automationOf(name)}%</span>}
          </Link>
        ))}
      </div>

      {atRisk.length > 0 && (
        <div className="duel">
          <div className="duel-side danger">
            <h2>Danger zone</h2>
            <p className="muted">Most of the routine work here can already be automated.</p>
            {atRisk.map((c) => <DuelRow key={c.id} career={c} />)}
          </div>
          <div className="duel-vs" aria-hidden="true">VS</div>
          <div className="duel-side safe">
            <h2>Safe harbour</h2>
            <p className="muted">Work that still needs hands, judgement and people.</p>
            {safe.map((c) => <DuelRow key={c.id} career={c} />)}
          </div>
        </div>
      )}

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

function DuelRow({ career }) {
  return (
    <Link to={`/careers/${career.id}`} className="duel-row">
      <RiskGauge value={career.automationPercent} size={92} label="AI" />
      <span>
        <b>{career.title}</b>
        <span className="muted small">
          {career.category} · demand {career.growthForecast >= 0 ? '+' : ''}{career.growthForecast}%
        </span>
      </span>
    </Link>
  )
}
