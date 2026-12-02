export default function Precedents({ items, onOpen, onClear }) {
  if (items.length === 0) return null
  return (
    <section className="precedents">
      <div className="precedents-head">
        <h2>📜 Hall of Precedents</h2>
        <button className="link-btn" onClick={onClear}>
          Burn the archive
        </button>
      </div>
      <p className="section-intro">Your past cases. Click one to reopen it in the same court.</p>
      <div className="precedent-list">
        {items.map((p) => (
          <button key={p.id + p.at} className={`precedent tone-${p.tone}`} onClick={() => onOpen(p.text, p.level)}>
            <span className="precedent-emoji">{p.judgeEmoji}</span>
            <span className="precedent-text">“{p.subject}”</span>
            <span className="precedent-verdict">{p.stamp}</span>
            <span className="precedent-court">{p.court}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
