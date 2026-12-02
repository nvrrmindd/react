import { Link } from 'react-router'

/**
 * Horizontal bar chart. rows = [[name, value], ...]
 * linkFor(name) -> clicking a row opens the filtered list.
 * max/suffix let the same component show counts or percents.
 */
export default function Breakdown({ title, note, rows, linkFor, max, suffix = '', colorFor }) {
  const top = max ?? Math.max(...rows.map(([, value]) => value), 1)
  return (
    <div className="breakdown">
      <h3>{title}</h3>
      {note && <p className="small muted">{note}</p>}
      {rows.length === 0 && <p className="muted small">No data yet.</p>}
      {rows.map(([name, value]) => (
        <div key={name} className="bar-row">
          <span className="bar-label">{linkFor ? <Link to={linkFor(name)}>{name}</Link> : name}</span>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${(value / top) * 100}%`, background: colorFor?.(name) }} />
          </div>
          <span className="bar-count">{value}{suffix}</span>
        </div>
      ))}
    </div>
  )
}
