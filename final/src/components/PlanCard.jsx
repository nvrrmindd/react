import { useState } from 'react'
import { Link } from 'react-router'
import Badge from './Badge'
import ProgressBar from './ProgressBar'
import SkillPath from './SkillPath'

/** One transition plan: progress + checklist of skills to learn. Used on the career page and profile. */
export default function PlanCard({ plan, onToggle, onDelete, compact = false }) {
  const [busySkill, setBusySkill] = useState('')
  const [error, setError] = useState('')

  async function handleToggle(skill) {
    setBusySkill(skill)
    setError('')
    try {
      await onToggle(plan, skill)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusySkill('')
    }
  }

  return (
    <div className={compact ? 'plan compact' : 'plan'}>
      {!compact && (
        <div className="plan-head">
          <div>
            <p className="eyebrow">{plan.category} · {plan.level}</p>
            <Link to={`/careers/${plan.careerId}`} className="plan-title">{plan.careerTitle}</Link>
            <p className="small muted">from “{plan.profileTitle}” · {plan.hoursPerWeek} h/week</p>
          </div>
          <Badge type={`status-${plan.status.replace(' ', '')}`}>{plan.status}</Badge>
        </div>
      )}
      {compact && <Badge type={`status-${plan.status.replace(' ', '')}`}>{plan.status}</Badge>}

      <ProgressBar value={plan.readiness} label="Readiness" />
      <SkillPath from={plan.profileTitle} to={plan.careerTitle} haveSkills={plan.haveSkills} steps={plan.steps} />
      <p className="small muted">
        {plan.weeksLeft > 0 ? `About ${plan.weeksLeft} weeks left` : 'Nothing left to learn'}
      </p>

      {plan.steps.length > 0 && (
        <ul className="checklist">
          {plan.steps.map((step) => (
            <li key={step.skill}>
              <label>
                <input
                  type="checkbox"
                  checked={step.done}
                  disabled={busySkill === step.skill}
                  onChange={() => handleToggle(step.skill)}
                />
                <span className={step.done ? 'done' : ''}>{step.skill}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="field-error">{error}</p>}

      <div className="form-actions start">
        <button className="btn ghost danger" onClick={() => onDelete(plan.careerId)}>Delete plan</button>
      </div>
    </div>
  )
}
