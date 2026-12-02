import { Link } from 'react-router'
import Badge from './Badge'
import FavoriteButton from './FavoriteButton'
import { photoOf } from '../categoryTheme'

export default function CareerCard({ career, plan }) {
  return (
    <Link to={`/careers/${career.id}`} className="card career-card">
      <div className="card-photo">
        <img src={photoOf(career.category, career.level)} alt="" loading="lazy" />
        <span className="pill on-photo">{career.category}</span>
      </div>
      <div className="card-body">
        <div className="card-top">
          <div>
            <p className="eyebrow">{career.level} level</p>
            <h3>{career.title}</h3>
          </div>
          <FavoriteButton career={career} />
        </div>
        <div className="meter" title={`AI can do about ${career.automationPercent}% of routine tasks`}>
          <span className="meter-label">AI can do</span>
          <span className={`meter-track risk-${career.aiRisk}`}>
            <span style={{ width: `${career.automationPercent}%` }} />
          </span>
          <b>{career.automationPercent}%</b>
        </div>
        <dl className="card-facts">
          <div><dt>Salary</dt><dd>${career.salary.toLocaleString()}</dd></div>
          <div>
            <dt>Demand</dt>
            <dd className={career.growthForecast >= 0 ? 'up' : 'down'}>
              {career.growthForecast >= 0 ? '+' : '−'}{Math.abs(career.growthForecast)}%
            </dd>
          </div>
          <div><dt>Format</dt><dd>{career.format}</dd></div>
        </dl>
        <div className="tags">
          <Badge type={`risk-${career.aiRisk}`}>{career.aiRisk} AI risk</Badge>
          {plan && <Badge type={`status-${plan.status.replace(' ', '')}`}>Plan {plan.readiness}%</Badge>}
        </div>
      </div>
    </Link>
  )
}
