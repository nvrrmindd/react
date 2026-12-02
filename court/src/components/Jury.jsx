export default function Jury({ jurors, votes, bribed, caught, onBribe, locked }) {
  const guilty = votes.filter(Boolean).length
  return (
    <div className="jury">
      <div className="jury-meter" aria-live="polite">
        <span className="meter-guilty">{guilty} guilty</span>
        <div className="meter-bar">
          <div className="meter-fill" style={{ width: `${(guilty / jurors.length) * 100}%` }} />
          <div className="meter-mid" />
        </div>
        <span className="meter-free">{jurors.length - guilty} not guilty</span>
      </div>
      <div className="jury-box">
        {jurors.map((j, i) => {
          const status = caught.includes(i) ? 'caught' : bribed.includes(i) ? 'bribed' : ''
          return (
            <button
              key={j.name}
              className={`juror ${votes[i] ? 'leans-guilty' : 'leans-free'} ${status}`}
              onClick={() => onBribe(i)}
              disabled={locked || bribed.includes(i) || caught.includes(i)}
              aria-label={`${j.name}, leaning ${votes[i] ? 'guilty' : 'not guilty'}. Offer a cookie.`}
            >
              <span className="juror-emoji">{j.emoji}</span>
              <span className="juror-name">{j.name}</span>
              <span className="juror-vote">{status === 'caught' ? '🚨 reported you' : status === 'bribed' ? '🍪 convinced' : votes[i] ? 'guilty' : 'not guilty'}</span>
            </button>
          )
        })}
      </div>
      {!locked && <p className="hint">Tap a juror to slip them a cookie 🍪. Some jurors are… honest. Careful.</p>}
    </div>
  )
}
