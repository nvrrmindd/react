import { Link, useNavigate, useParams } from 'react-router'
import { useJob } from '../hooks/useJobs'
import StatusMessage from '../components/StatusMessage'
import Badge from '../components/Badge'
import FavoriteButton from '../components/FavoriteButton'
import ApplyPanel from '../components/ApplyPanel'

export default function JobDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const validId = /^\d+$/.test(id)
  const { data: job, loading, error, refetch } = useJob(id)

  if (!validId || error?.status === 404) {
    return (
      <div className="not-found">
        <h1>404</h1>
        <p>Job “{id}” does not exist.</p>
        <Link to="/jobs" className="btn">Back to jobs</Link>
      </div>
    )
  }
  if (error) return <StatusMessage type="error" text={error.message} onRetry={refetch} />
  if (loading || !job) return <StatusMessage type="loading" text="Loading job…" />

  return (
    <section>
      <div className="detail-nav">
        <button className="btn ghost" onClick={() => navigate(-1)}>← Back</button>
        <FavoriteButton job={job} withText />
      </div>

      <div className="detail-layout">
        <article className="detail">
          <h1>{job.title}</h1>
          <p className="muted">{job.company}</p>
          <p className="salary big">${job.salary.toLocaleString()} / month</p>

          <dl className="facts">
            <div><dt>City</dt><dd>{job.city}</dd></div>
            <div><dt>Level</dt><dd>{job.level}</dd></div>
            <div><dt>Employment</dt><dd>{job.employmentType}</dd></div>
            <div><dt>Experience</dt><dd>{job.minExperience}+ years</dd></div>
            <div><dt>AI risk</dt><dd><Badge type={`risk-${job.aiRisk}`}>{job.aiRisk}</Badge></dd></div>
            <div><dt>Posted</dt><dd>{job.postedAt}</dd></div>
          </dl>

          <h3>Required skills</h3>
          <div className="tags">{job.skills.map((s) => <Badge key={s}>{s}</Badge>)}</div>
          <h3>AI tools used by the team</h3>
          <div className="tags">{job.aiTools.map((t) => <Badge key={t}>{t}</Badge>)}</div>
          <h3>Description</h3>
          <p>{job.description}</p>
          <p className="small">
            <Link to={`/jobs?search=${encodeURIComponent(job.company)}`}>More jobs at {job.company} →</Link>
          </p>
        </article>

        <ApplyPanel job={job} />
      </div>
    </section>
  )
}
