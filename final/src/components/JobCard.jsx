import { Link } from 'react-router'
import Badge from './Badge'
import FavoriteButton from './FavoriteButton'

export default function JobCard({ job, application }) {
  return (
    <Link to={`/jobs/${job.id}`} className="card">
      <div className="card-top">
        <h3>{job.title}</h3>
        <FavoriteButton job={job} />
      </div>
      <p className="muted">
        {job.company} · {job.city} · {job.level}
      </p>
      <p className="salary">${job.salary.toLocaleString()} / month</p>
      <div className="tags">
        <Badge type={`risk-${job.aiRisk}`}>AI risk: {job.aiRisk}</Badge>
        <Badge>{job.employmentType}</Badge>
        {application && <Badge type={`status-${application.status.replace(' ', '')}`}>{application.status}</Badge>}
      </div>
      <p className="muted small">Posted {job.postedAt}</p>
    </Link>
  )
}
