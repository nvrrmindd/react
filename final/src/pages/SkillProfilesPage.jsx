import { useState } from 'react'
import useSkillProfiles from '../hooks/useSkillProfiles'
import SkillProfileForm from '../components/SkillProfileForm'
import StatusMessage from '../components/StatusMessage'
import Alert from '../components/Alert'
import Badge from '../components/Badge'

/** Secondary entity management: full CRUD for skill profiles. */
export default function SkillProfilesPage() {
  const { profiles, loading, error, create, update, remove } = useSkillProfiles()
  const [editing, setEditing] = useState(null) // null | 'new' | profile object
  const [message, setMessage] = useState(null)

  async function handleSubmit(values) {
    if (editing === 'new') await create(values)
    else await update(editing.id, values)
    setMessage({ type: 'success', text: editing === 'new' ? 'Profile created.' : 'Profile updated.' })
    setEditing(null)
  }

  async function handleDelete(profile) {
    if (!window.confirm(`Delete profile “${profile.title}”?`)) return
    try {
      await remove(profile.id)
      setMessage({ type: 'success', text: 'Profile deleted.' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <section>
      <div className="page-head">
        <header className="page-intro">
          <h1>My skills</h1>
          <p className="muted">Describe what you can do now. A profile is the starting point of a transition plan.</p>
        </header>
        {!editing && (
          <button className="btn" onClick={() => { setEditing('new'); setMessage(null) }}>
            New profile
          </button>
        )}
      </div>

      <Alert type={message?.type} onClose={() => setMessage(null)}>{message?.text}</Alert>

      {editing && (
        <SkillProfileForm
          key={editing === 'new' ? 'new' : editing.id}
          profile={editing === 'new' ? null : editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading && <StatusMessage type="loading" text="Loading profiles…" />}
      {error && <StatusMessage type="error" text={error} />}
      {!loading && !error && profiles.length === 0 && !editing && (
        <StatusMessage type="empty" text="No skill profiles yet. Create the first one." />
      )}

      <div className="grid">
        {profiles.map((p) => (
          <article key={p.id} className="card static profile-card">
            <div className="profile-card-head">
              <span className="initial" aria-hidden="true">{p.title[0].toUpperCase()}</span>
              <div>
                <p className="eyebrow">{p.currentRole || 'Current job not set'}</p>
                <h3>{p.title}</h3>
              </div>
            </div>
            <p className="muted small">
              {p.experienceYears} years of experience · {p.hoursPerWeek} h/week for learning
            </p>
            <div className="tags">{p.skills.map((s) => <Badge key={s}>{s}</Badge>)}</div>
            {p.about && <p className="small">{p.about}</p>}
            <div className="form-actions start">
              <button className="btn ghost" onClick={() => { setEditing(p); setMessage(null) }}>Edit</button>
              <button className="btn ghost danger" onClick={() => handleDelete(p)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
