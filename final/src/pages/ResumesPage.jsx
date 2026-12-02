import { useState } from 'react'
import useResumes from '../hooks/useResumes'
import ResumeForm from '../components/ResumeForm'
import StatusMessage from '../components/StatusMessage'
import Alert from '../components/Alert'
import Badge from '../components/Badge'

/** Secondary entity management: full CRUD for resumes. */
export default function ResumesPage() {
  const { resumes, loading, error, create, update, remove } = useResumes()
  const [editing, setEditing] = useState(null) // null | 'new' | resume object
  const [message, setMessage] = useState(null)

  async function handleSubmit(values) {
    if (editing === 'new') await create(values)
    else await update(editing.id, values)
    setMessage({ type: 'success', text: editing === 'new' ? 'Resume created.' : 'Resume updated.' })
    setEditing(null)
  }

  async function handleDelete(resume) {
    if (!window.confirm(`Delete resume “${resume.title}”?`)) return
    try {
      await remove(resume.id)
      setMessage({ type: 'success', text: 'Resume deleted.' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <section>
      <div className="page-head">
        <h1>My resumes</h1>
        {!editing && (
          <button className="btn" onClick={() => { setEditing('new'); setMessage(null) }}>
            + New resume
          </button>
        )}
      </div>
      <p className="muted">Use a resume to apply to jobs. Your resumes are private and saved in your account.</p>

      <Alert type={message?.type} onClose={() => setMessage(null)}>{message?.text}</Alert>

      {editing && (
        <ResumeForm
          key={editing === 'new' ? 'new' : editing.id}
          resume={editing === 'new' ? null : editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading && <StatusMessage type="loading" text="Loading resumes…" />}
      {error && <StatusMessage type="error" text={error} />}
      {!loading && !error && resumes.length === 0 && !editing && (
        <StatusMessage type="empty" text="No resumes yet. Create your first one!" />
      )}

      <div className="grid">
        {resumes.map((r) => (
          <article key={r.id} className="card static">
            <div className="card-top">
              <h3>{r.title}</h3>
              <Badge>{r.level}</Badge>
            </div>
            <p className="muted">
              {r.experienceYears} years · expects ${r.expectedSalary.toLocaleString()}
            </p>
            <div className="tags">{r.skills.map((s) => <Badge key={s}>{s}</Badge>)}</div>
            {r.about && <p className="small">{r.about}</p>}
            <div className="form-actions start">
              <button className="btn ghost" onClick={() => { setEditing(r); setMessage(null) }}>Edit</button>
              <button className="btn ghost danger" onClick={() => handleDelete(r)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
