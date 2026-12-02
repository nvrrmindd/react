import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import useResumes from '../hooks/useResumes'
import useApplications from '../hooks/useApplications'
import { calculateMatch } from '../services/matching'
import Alert from './Alert'
import Badge from './Badge'

/** Custom business feature: choose a resume -> see match preview -> apply -> result saved. */
export default function ApplyPanel({ job }) {
  const { user } = useAuth()
  const { resumes, loading } = useResumes()
  const { getApplication, apply, withdraw } = useApplications()
  const [resumeId, setResumeId] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null)

  const application = getApplication(job.id)
  const selected = resumes.find((r) => r.id === resumeId) || resumes[0]
  const preview = useMemo(() => (selected ? calculateMatch(job, selected) : null), [job, selected])

  if (!user) {
    return (
      <div className="panel apply">
        <h3>Apply with your resume</h3>
        <p className="muted">
          <Link to="/login">Log in</Link> to apply. We will compare your resume with this job and calculate a match score.
        </p>
      </div>
    )
  }

  async function handleApply() {
    setBusy(true)
    setMessage(null)
    try {
      const result = await apply(job, selected)
      setMessage({ type: 'success', text: `Application sent! Match ${result.score}% → ${result.status}.` })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setBusy(false)
    }
  }

  async function handleWithdraw() {
    setBusy(true)
    try {
      await withdraw(job.id)
      setMessage({ type: 'success', text: 'Application withdrawn. You can apply again.' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setBusy(false)
    }
  }

  const active = application && application.status !== 'Withdrawn'

  return (
    <div className="panel apply">
      <h3>Apply with your resume</h3>
      <Alert type={message?.type} onClose={() => setMessage(null)}>{message?.text}</Alert>

      {active ? (
        <div className="result">
          <p>
            You applied with <b>{application.resumeTitle}</b>
          </p>
          <ScoreBar score={application.score} />
          <p>
            Status: <Badge type={`status-${application.status.replace(' ', '')}`}>{application.status}</Badge>
          </p>
          {application.missingSkills.length > 0 && (
            <p className="small muted">Missing skills: {application.missingSkills.join(', ')}</p>
          )}
          <div className="form-actions start">
            <Link to="/profile" className="btn ghost">My applications</Link>
            <button className="btn ghost danger" onClick={handleWithdraw} disabled={busy}>
              Withdraw
            </button>
          </div>
        </div>
      ) : loading ? (
        <p className="muted">Loading your resumes…</p>
      ) : resumes.length === 0 ? (
        <p className="muted">
          You have no resumes yet. <Link to="/resumes">Create a resume</Link> first.
        </p>
      ) : (
        <>
          <label className="field">
            <span>Resume</span>
            <select className="input" value={selected.id} onChange={(e) => setResumeId(e.target.value)}>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({r.level})
                </option>
              ))}
            </select>
          </label>
          <div className="result">
            <p className="small muted">Match preview</p>
            <ScoreBar score={preview.score} />
            <p className="small">
              Skills {preview.parts.skills}/60 · Level {preview.parts.level}/20 · Salary {preview.parts.salary}/20 →{' '}
              <b>{preview.status}</b>
            </p>
            {preview.missingSkills.length > 0 && (
              <p className="small muted">Missing skills: {preview.missingSkills.join(', ')}</p>
            )}
          </div>
          <button className="btn" onClick={handleApply} disabled={busy}>
            {busy ? 'Sending…' : 'Apply now'}
          </button>
        </>
      )}
    </div>
  )
}

export function ScoreBar({ score }) {
  return (
    <div className="score">
      <div className="bar">
        <div className="bar-fill" style={{ width: `${score}%` }} />
      </div>
      <b>{score}%</b>
    </div>
  )
}
