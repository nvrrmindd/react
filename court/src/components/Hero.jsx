import { useState } from 'react'
import { EXAMPLES } from '../engine/content'

export default function Hero({ onSubmit }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function submit(value) {
    const v = value.trim()
    if (v.length < 3) {
      setError('The court cannot judge silence. Write at least 3 characters.')
      return
    }
    setError('')
    onSubmit(v)
  }

  return (
    <header className="hero">
      <div className="hero-pillars" aria-hidden="true">🏛️</div>
      <p className="hero-kicker">Est. today · Jurisdiction: literally everything</p>
      <h1>
        Court of <em>Everything</em>
      </h1>
      <p className="hero-sub">
        A hot take. A habit. Something your roommate did. Type it in — a judge, a jury of 12 animals and one very
        upset goose will decide its fate.
      </p>

      <form
        className="case-form"
        onSubmit={(e) => {
          e.preventDefault()
          submit(text)
        }}
      >
        <label htmlFor="case-input" className="form-label">
          Form 27-B · Statement of the Accused
        </label>
        <textarea
          id="case-input"
          className="case-input"
          rows={2}
          maxLength={160}
          placeholder="e.g. A hot dog is a sandwich"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submit(text)
            }
          }}
        />
        <div className="form-foot">
          <span className="char-count">{text.length}/160</span>
          <button className="stamp-btn" type="submit">
            ⚖️ Summon the court
          </button>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
      </form>

      <div className="examples">
        <span className="examples-label">Pending cases:</span>
        {EXAMPLES.map((ex) => (
          <button key={ex} className="chip" onClick={() => submit(ex)}>
            {ex}
          </button>
        ))}
      </div>
      <div className="scroll-hint" aria-hidden="true">↓</div>
    </header>
  )
}
