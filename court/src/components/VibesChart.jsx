/** Exhibit C: a very scientific chart. */
export default function VibesChart({ values }) {
  const w = 240
  const h = 110
  const step = w / (values.length - 1)
  const points = values.map((v, i) => `${i * step},${h - (v / 100) * (h - 10) - 5}`).join(' ')
  return (
    <svg viewBox={`-10 -5 ${w + 20} ${h + 30}`} className="vibes-chart" role="img" aria-label="Line chart of vibes over time, it goes everywhere">
      <line x1="0" y1={h} x2={w} y2={h} className="axis" />
      <line x1="0" y1="0" x2="0" y2={h} className="axis" />
      <polyline points={points} className="vibes-line" />
      {values.map((v, i) => (
        <circle key={i} cx={i * step} cy={h - (v / 100) * (h - 10) - 5} r="3.5" className="vibes-dot" />
      ))}
      <text x={w / 2} y={h + 20} textAnchor="middle" className="chart-label">time (approximately)</text>
    </svg>
  )
}
