/** Half-circle gauge: how much of the work AI can already do (0–100%). */
export default function RiskGauge({ value, size = 160, label = 'of tasks AI can do' }) {
  const angle = Math.PI * (1 - value / 100) // 180° = 0%, 0° = 100%
  const x = 100 + 78 * Math.cos(angle)
  const y = 100 - 78 * Math.sin(angle)
  return (
    <figure className="gauge" style={{ width: size }}>
      <svg viewBox="0 0 200 112" role="img" aria-label={`${value}% ${label}`}>
        <path d="M22 100 A78 78 0 0 1 61 32.5" className="g-low" />
        <path d="M61 32.5 A78 78 0 0 1 139 32.5" className="g-mid" />
        <path d="M139 32.5 A78 78 0 0 1 178 100" className="g-high" />
        <line x1="100" y1="100" x2={x} y2={y} className="g-needle" />
        <circle cx="100" cy="100" r="9" className="g-hub" />
      </svg>
      <figcaption>
        <b>{value}%</b>
        <span>{label}</span>
      </figcaption>
    </figure>
  )
}
