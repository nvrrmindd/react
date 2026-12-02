import { Link } from 'react-router'
import Badge from './Badge'
import FavoriteButton from './FavoriteButton'

export default function CareerCard({ career, plan }) {
  return (
    <Link to={`/careers/${career.id}`} className="card">
      <div className="card-top">
        <div>
          <p className="eyebrow">{career.category} · {career.level}</p>
          <h3>{career.title}</h3>
        </div>
        <FavoriteButton career={career} />
      </div>
      <div className="meter" title={`AI can do about ${career.automationPercent}% of routine tasks`}>
        <span className="meter-label">AI automation</span>
        <span className={`meter-track risk-${career.aiRisk}`}>
          <span style={{ width: `${career.automationPercent}%` }} />
        </span>
        <b>{career.automationPercent}%</b>
      </div>
      <dl className="card-facts">
        <div><dt>Salary</dt><dd>${career.salary.toLocaleString()}</dd></div>
        <div><dt>5-year demand</dt><dd>{career.growthForecast > 0 ? '+' : ''}{career.growthForecast}%</dd></div>
        <div><dt>Format</dt><dd>{career.format}</dd></div>
      </dl>
      <div className="tags">
        <Badge type={`risk-${career.aiRisk}`}>{career.aiRisk} risk</Badge>
        {plan && <Badge type={`status-${plan.status.replace(' ', '')}`}>Plan: {plan.readiness}%</Badge>}
      </div>
    </Link>
  )
}
