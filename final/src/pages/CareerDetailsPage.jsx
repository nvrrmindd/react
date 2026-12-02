import { Link, useNavigate, useParams } from 'react-router'
import { useCareer } from '../hooks/useCareers'
import StatusMessage from '../components/StatusMessage'
import Badge from '../components/Badge'
import FavoriteButton from '../components/FavoriteButton'
import PlanPanel from '../components/PlanPanel'
import RiskGauge from '../components/RiskGauge'
import { themeOf } from '../categoryTheme'

export default function CareerDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const validId = /^\d+$/.test(id)
  const { data: career, loading, error, refetch } = useCareer(id)

  if (!validId || error?.status === 404) {
    return (
      <div className="not-found">
        <h1>404</h1>
        <p>Career “{id}” does not exist.</p>
        <Link to="/careers" className="btn">Back to careers</Link>
      </div>
    )
  }
  if (error) return <StatusMessage type="error" text={error.message} onRetry={refetch} />
  if (loading || !career) return <StatusMessage type="loading" text="Loading career…" />

  const growth = `${career.growthForecast > 0 ? '+' : ''}${career.growthForecast}%`
  const theme = themeOf(career.category)

  return (
    <section>
      <div className="detail-nav">
        <button className="btn ghost" onClick={() => navigate(-1)}>← Back</button>
        <FavoriteButton career={career} />
      </div>

      <div className="detail-layout">
        <article className="detail">
          <header className="detail-banner" style={{ background: theme.color, color: theme.text }}>
            <div>
              <p className="eyebrow">{career.category} · {career.level}</p>
              <h1>{career.title}</h1>
              <p className="salary big">${career.salary.toLocaleString()} / month</p>
            </div>
            <img src={theme.image} alt="" />
          </header>

          <div className="detail-gauge">
            <RiskGauge value={career.automationPercent} size={200} />
            <p>
              <Badge type={`risk-${career.aiRisk}`}>{career.aiRisk} AI risk</Badge>
              <br />
              Demand in 5 years: <b className={career.growthForecast >= 0 ? 'up' : 'down'}>{growth}</b>
            </p>
          </div>

          <dl className="facts">
            <div><dt>AI risk</dt><dd><Badge type={`risk-${career.aiRisk}`}>{career.aiRisk}</Badge></dd></div>
            <div><dt>Tasks AI can do</dt><dd>{career.automationPercent}%</dd></div>
            <div><dt>Demand in 5 years</dt><dd>{growth} ({career.demand})</dd></div>
            <div><dt>Work format</dt><dd>{career.format}</dd></div>
            <div><dt>Time to learn</dt><dd>~{career.learnMonths} months</dd></div>
            <div><dt>Experience</dt><dd>{career.minExperience}+ years</dd></div>
          </dl>

          <h3>Skills you need</h3>
          <div className="tags">{career.skills.map((s) => <Badge key={s}>{s}</Badge>)}</div>
          <h3>AI tools already used here</h3>
          <div className="tags">{career.aiTools.map((t) => <Badge key={t}>{t}</Badge>)}</div>
          <h3>Outlook</h3>
          <p>{career.description}</p>
          <p className="small">
            <Link to={`/careers?category=${encodeURIComponent(career.category)}&sort=risk`}>
              Safer careers in {career.category} →
            </Link>
          </p>
        </article>

        <PlanPanel career={career} />
      </div>
    </section>
  )
}
