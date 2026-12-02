/** Labelled 0–100% bar (readiness of a plan). */
export default function ProgressBar({ value, label }) {
  return (
    <div className="progress">
      <div className="progress-head small">
        <span>{label}</span>
        <b>{value}%</b>
      </div>
      <div className="progress-track" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
