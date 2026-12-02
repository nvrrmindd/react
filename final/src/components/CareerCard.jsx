import { Link } from 'react-router'
import Badge from './Badge'
import FavoriteButton from './FavoriteButton'
import { themeOf } from '../categoryTheme'

const stampText = { Low: 'Safe bet', Medium: 'Changing', High: 'At risk' }

export default function CareerCard({ career, plan }) {
  const theme = themeOf(career.category)
  return (
    <Link to={`/careers/${career.id}`} className="card career-card" style={{ '--cat': theme.color }}>
      <div className="card-art">
        <img src={theme.image} alt="" loading="lazy" />
        <span className="chip" style={{ background: theme.color, color: theme.text }}>{career.category}</span>
        <span className={`stamp risk-${career.aiRisk}`}>{stampText[career.aiRisk]}</span>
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
              {career.growthForecast >= 0 ? '▲' : '▼'} {Math.abs(career.growthForecast)}%
            </dd>
          </div>
          <div><dt>Format</dt><dd>{career.format}</dd></div>
        </dl>
        {plan && (
          <div className="tags">
            <Badge type={`status-${plan.status.replace(' ', '')}`}>Your plan: {plan.readiness}% ready</Badge>
          </div>
        )}
      </div>
    </Link>
  )
}
