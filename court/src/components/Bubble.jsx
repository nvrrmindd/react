/** A character + speech bubble with transcript text. */
export default function Bubble({ emoji, name, role, children, side = 'left', big = false }) {
  return (
    <div className={`bubble-row ${side}`}>
      <div className={`avatar ${big ? 'big' : ''}`} aria-hidden="true">
        {emoji}
      </div>
      <div className="bubble">
        <div className="bubble-name">
          {name} {role && <span className="bubble-role">· {role}</span>}
        </div>
        <div className="bubble-text">{children}</div>
      </div>
    </div>
  )
}
