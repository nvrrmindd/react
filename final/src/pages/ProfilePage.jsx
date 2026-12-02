import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import useApplications from '../hooks/useApplications'
import useFavorites from '../hooks/useFavorites'
import useResumes from '../hooks/useResumes'
import StatCard from '../components/StatCard'
import StatusMessage from '../components/StatusMessage'
import Badge from '../components/Badge'
import { ScoreBar } from '../components/ApplyPanel'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { applications, loading, error, summary, withdraw, remove } = useApplications()
  const { count: favCount } = useFavorites()
  const { resumes } = useResumes()

  return (
    <section>
      <div className="profile-head panel">
        <div className="avatar" aria-hidden="true">{(user.displayName || user.email)[0].toUpperCase()}</div>
        <div>
          <h1>{user.displayName || 'My profile'}</h1>
          <p className="muted">{user.email}</p>
          <p className="small muted">
            Member since {new Date(user.metadata.creationTime).toLocaleDateString()} · last login{' '}
            {new Date(user.metadata.lastSignInTime).toLocaleString()}
          </p>
        </div>
        <button className="btn ghost" onClick={logout}>Log out</button>
      </div>

      <div className="stats">
        <StatCard label="Resumes" value={resumes.length}><Link to="/resumes">Manage →</Link></StatCard>
        <StatCard label="Favorites" value={favCount}><Link to="/favorites">Open →</Link></StatCard>
        <StatCard label="Active applications" value={summary.active} />
        <StatCard label="Interviews" value={summary.interviews} />
        <StatCard label="Average match" value={`${summary.avgScore}%`} />
      </div>

      <h2>My applications</h2>
      {loading && <StatusMessage type="loading" text="Loading applications…" />}
      {error && <StatusMessage type="error" text={error} />}
      {!loading && applications.length === 0 && (
        <StatusMessage type="empty" text="No applications yet. Open a job and apply with a resume." />
      )}
      <div className="list">
        {applications.map((a) => (
          <div key={a.id} className="list-row">
            <div className="list-main">
              <Link to={`/jobs/${a.jobId}`}><b>{a.jobTitle}</b></Link>
              <span className="muted small"> · {a.company} · ${a.salary.toLocaleString()} · resume “{a.resumeTitle}”</span>
              <ScoreBar score={a.score} />
            </div>
            <Badge type={`status-${a.status.replace(' ', '')}`}>{a.status}</Badge>
            {a.status !== 'Withdrawn' ? (
              <button className="btn ghost" onClick={() => withdraw(a.jobId)}>Withdraw</button>
            ) : (
              <button className="btn ghost danger" onClick={() => remove(a.jobId)}>Delete</button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
