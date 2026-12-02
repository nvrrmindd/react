import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import useSkillProfiles from '../hooks/useSkillProfiles'
import usePlans from '../hooks/usePlans'
import { buildPlan } from '../services/planning'
import Alert from './Alert'
import PlanCard from './PlanCard'
import ProgressBar from './ProgressBar'

/** Custom business feature: choose a skill profile -> preview the gap -> create a transition plan. */
export default function PlanPanel({ career }) {
  const { user } = useAuth()
  const { profiles, loading } = useSkillProfiles()
  const { getPlan, create, toggle, remove } = usePlans()
  const [profileId, setProfileId] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null)

  const plan = getPlan(career.id)
  const selected = profiles.find((p) => p.id === profileId) || profiles[0]
  const preview = useMemo(() => (selected ? buildPlan(career, selected) : null), [career, selected])

  if (!user) {
    return (
      <aside className="panel side">
        <h3>Plan a switch to this career</h3>
        <p className="muted">
          <Link to="/login">Log in</Link> to compare your skills with this career and get a step-by-step plan.
        </p>
      </aside>
    )
  }

  async function handleCreate() {
    setBusy(true)
    setMessage(null)
    try {
      const result = await create(career, selected)
      setMessage({ type: 'success', text: `Plan created: ${result.steps.length} skills to learn, about ${result.weeksLeft} weeks.` })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete() {
    try {
      await remove(career.id)
      setMessage({ type: 'success', text: 'Plan deleted.' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <aside className="panel side">
      <h3>Your transition plan</h3>
      <Alert type={message?.type} onClose={() => setMessage(null)}>{message?.text}</Alert>

      {plan ? (
        <PlanCard plan={plan} onToggle={toggle} onDelete={handleDelete} compact />
      ) : loading ? (
        <p className="muted">Loading your skill profiles…</p>
      ) : profiles.length === 0 ? (
        <p className="muted">
          First describe what you can do now. <Link to="/skills">Create a skill profile</Link>
        </p>
      ) : (
        <>
          <label className="field">
            <span>Starting from profile</span>
            <select className="input" value={selected.id} onChange={(e) => setProfileId(e.target.value)}>
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </label>
          <div className="result">
            <ProgressBar value={preview.readiness} label="Ready now" />
            <p className="small">
              You have {preview.haveSkills.length} of {career.skills.length} skills.{' '}
              {preview.steps.length > 0 ? (
                <>About <b>{preview.weeksLeft} weeks</b> at {selected.hoursPerWeek} h/week.</>
              ) : (
                <b>You already have every skill.</b>
              )}
            </p>
            {preview.steps.length > 0 && (
              <p className="small muted">To learn: {preview.steps.map((s) => s.skill).join(', ')}</p>
            )}
          </div>
          <button className="btn" onClick={handleCreate} disabled={busy}>
            {busy ? 'Saving…' : 'Create plan'}
          </button>
        </>
      )}
    </aside>
  )
}
