/** Endless scrolling strip of short facts (CSS animation, pauses on hover). */
export default function Ticker({ items }) {
  if (!items.length) return null
  const row = items.map((item, i) => (
    <span key={i} className={`ticker-item ${item.tone}`}>
      {item.text}
    </span>
  ))
  return (
    <div className="ticker" aria-label="Career facts">
      <div className="ticker-track">
        {row}
        <span aria-hidden="true" className="ticker-copy">{row}</span>
      </div>
    </div>
  )
}
