import { Link } from 'react-router'

/** Horizontal bar chart. linkFor(name) -> clicking a row opens filtered records. */
export default function Breakdown({ title, rows, linkFor }) {
  const max = Math.max(...rows.map(([, count]) => count), 1)
  return (
    <div className="breakdown">
      <h3>{title}</h3>
      {rows.length === 0 && <p className="muted small">No data yet.</p>}
      {rows.map(([name, count]) => (
        <div key={name} className="bar-row">
          <span className="bar-label">{linkFor ? <Link to={linkFor(name)}>{name}</Link> : name}</span>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${(count / max) * 100}%` }} />
          </div>
          <span className="bar-count">{count}</span>
        </div>
      ))}
    </div>
  )
}
