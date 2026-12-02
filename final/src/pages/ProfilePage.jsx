import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import usePlans from '../hooks/usePlans'
import useFavorites from '../hooks/useFavorites'
import useSkillProfiles from '../hooks/useSkillProfiles'
import StatCard from '../components/StatCard'
import StatusMessage from '../components/StatusMessage'
import PlanCard from '../components/PlanCard'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { plans, loading, error, summary, toggle, remove } = usePlans()
  const { count: favCount } = useFavorites()
  const { profiles } = useSkillProfiles()

  return (
    <section>
      <div className="profile-head">
        <div className="avatar" aria-hidden="true">{(user.displayName || user.email)[0].toUpperCase()}</div>
        <div>
          <h1>{user.displayName || 'My account'}</h1>
          <p className="muted">{user.email}</p>
          <p className="small muted">
            Member since {new Date(user.metadata.creationTime).toLocaleDateString()} · last login{' '}
            {new Date(user.metadata.lastSignInTime).toLocaleString()}
          </p>
        </div>
        <button className="btn ghost" onClick={logout}>Log out</button>
      </div>

      <div className="stats">
        <StatCard label="Skill profiles" value={profiles.length}><Link to="/skills">Manage →</Link></StatCard>
        <StatCard label="Saved careers" value={favCount}><Link to="/favorites">Open →</Link></StatCard>
        <StatCard label="Plans" value={summary.total} />
        <StatCard label="Average readiness" value={`${summary.avgReadiness}%`} />
        <StatCard label="Skills learned" value={summary.skillsLearned} />
      </div>

      <h2>My transition plans</h2>
      {loading && <StatusMessage type="loading" text="Loading plans…" />}
      {error && <StatusMessage type="error" text={error} />}
      {!loading && plans.length === 0 && (
        <StatusMessage type="empty" text="No plans yet. Open a career and create a plan from one of your skill profiles." />
      )}
      <div className="plans">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} onToggle={toggle} onDelete={remove} />
        ))}
      </div>
    </section>
  )
}
