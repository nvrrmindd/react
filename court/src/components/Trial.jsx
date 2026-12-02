import { useMemo, useRef, useState } from 'react'
import { COURTS, DEFENDER, OBJECTION_REPLIES, PROSECUTOR } from '../engine/content'
import { getVerdict } from '../engine/generateCase'
import Section from './Section'
import Bubble from './Bubble'
import Reveal from './Reveal'
import VibesChart from './VibesChart'
import Jury from './Jury'
import { downloadVerdictCard } from './shareCard'

const MAX_OBJECTIONS = 3

export default function Trial({ trial, sound, onAppeal, onNewCase, onVerdict }) {
  const [objections, setObjections] = useState([]) // [{ sustained, reply }]
  const [bribed, setBribed] = useState([])
  const [caught, setCaught] = useState([])
  const [verdictShown, setVerdictShown] = useState(false)
  const [delivering, setDelivering] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  const sustained = objections.filter((o) => o.sustained).length
  const overruled = objections.length - sustained

  // every interaction moves the "guilt" level, jurors vote by their personal leaning
  const guilt = Math.min(100, Math.max(0, trial.baseGuilt - sustained * 12 + overruled * 4 + caught.length * 10))
  const votes = useMemo(
    () => trial.jurors.map((j, i) => (bribed.includes(i) ? false : j.leaning < guilt)),
    [trial.jurors, bribed, guilt]
  )
  const verdict = getVerdict(votes.filter(Boolean).length, votes.length)

  const sentence =
    verdict.tone === 'guilty'
      ? trial.sentenceGuilty +
        (caught.length ? `, plus ${caught.length * 10} hours of community service for cookie-based corruption` : '')
      : verdict.tone === 'innocent'
        ? `You are awarded ${trial.sentenceInnocent}.`
        : 'Everyone goes home. The pigeon keeps the bread.'

  function flash(message) {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }

  function object() {
    if (objections.length >= MAX_OBJECTIONS) {
      sound.fail()
      flash(OBJECTION_REPLIES.tooMany)
      return
    }
    sound.objection()
    const isSustained = ((trial.objectionSeed >> objections.length) & 1) === 1
    const pool = isSustained ? OBJECTION_REPLIES.sustained : OBJECTION_REPLIES.overruled
    const reply = pool[objections.length % pool.length]
    setObjections((prev) => [...prev, { sustained: isSustained, reply }])
  }

  function bribe(index) {
    if (Math.random() < 0.3) {
      sound.fail()
      setCaught((prev) => [...prev, index])
      flash(`🚨 ${trial.jurors[index].name} reported your cookie to the judge! Guilt +10.`)
    } else {
      sound.pop()
      setBribed((prev) => [...prev, index])
      flash(`🍪 ${trial.jurors[index].name} accepted the cookie and now sees things differently.`)
    }
  }

  function deliver() {
    setDelivering(true)
    ;[0, 380, 760].forEach((ms) => setTimeout(sound.gavel, ms))
    setTimeout(() => {
      setVerdictShown(true)
      setDelivering(false)
      verdict.tone === 'innocent' ? sound.fanfare() : sound.gavel()
      document.body.classList.add('shake')
      setTimeout(() => document.body.classList.remove('shake'), 500)
      onVerdict({ trial, verdict, sentence })
    }, 1150)
  }

  async function copyLink() {
    const url = new URL(window.location.href)
    url.search = new URLSearchParams({ case: trial.text, level: trial.level }).toString()
    try {
      await navigator.clipboard.writeText(url.toString())
      flash('🔗 Link copied. Same case = same court, every time.')
    } catch {
      flash(url.toString())
    }
  }

  const nextCourt = COURTS[trial.level + 1]

  return (
    <div className="trial">
      {/* 1. CASE FILE */}
      <Section id="case" step="I" title="The Case">
        <Reveal>
          <div className="case-file">
            <div className="case-file-top">
              <span>{trial.court.name}</span>
              <span>Case No. {trial.caseNo}</span>
            </div>
            <h3 className="case-title">
              The People <span className="v">v.</span> “{trial.subject}”
            </h3>
            <p className="case-division">Filed under: {trial.category.label}</p>
            <div className="charges">
              <p className="charges-label">Charges:</p>
              <ol>
                {trial.charges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                {caught.length > 0 && <li className="new-charge">Bribing a juror with a cookie (×{caught.length})</li>}
              </ol>
            </div>
            <div className="paperclip" aria-hidden="true">📎</div>
          </div>
        </Reveal>
      </Section>

      {/* 2. JUDGE */}
      <Section id="judge" step="II" title="All Rise">
        <Reveal>
          <div className="bench">
            <div className="judge-emoji" aria-hidden="true">{trial.judge.emoji}</div>
            <div className="bench-desk">
              <p className="judge-name">{trial.judge.name}</p>
              <p className="judge-bio">{trial.judge.bio}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <Bubble emoji={trial.judge.emoji} name={trial.judge.name} role="presiding">
            {trial.judge.catchphrase} Let’s get this over with. Prosecution, go.
          </Bubble>
        </Reveal>
      </Section>

      {/* 3. ARGUMENTS */}
      <Section id="arguments" step="III" title="Opening Arguments">
        <p className="section-intro">
          {PROSECUTOR.emoji} {PROSECUTOR.name} — <i>{PROSECUTOR.bio}</i> vs. {DEFENDER.emoji} {DEFENDER.name} —{' '}
          <i>{DEFENDER.bio}</i>
        </p>
        {trial.prosecution.map((line, i) => (
          <Reveal key={'p' + i}>
            <Bubble emoji={PROSECUTOR.emoji} name={PROSECUTOR.name} role="prosecution">
              {line}
            </Bubble>
            <Reveal delay={120}>
              <Bubble emoji={DEFENDER.emoji} name={DEFENDER.name} role="defense" side="right">
                {trial.defense[i]}
              </Bubble>
            </Reveal>
          </Reveal>
        ))}

        <div className="objection-zone">
          <button className="objection-btn" onClick={object} disabled={verdictShown}>
            OBJECTION!
          </button>
          <p className="hint">
            {objections.length < MAX_OBJECTIONS
              ? `You have ${MAX_OBJECTIONS - objections.length} objection${MAX_OBJECTIONS - objections.length === 1 ? '' : 's'} left. Sustained ones help you.`
              : 'No objections left. The judge is staring at you.'}
          </p>
          <ul className="objection-log" aria-live="polite">
            {objections.map((o, i) => (
              <li key={i} className={o.sustained ? 'sus' : 'over'}>
                {trial.judge.emoji} “{o.reply}”
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. WITNESSES */}
      <Section id="witnesses" step="IV" title="The Witnesses">
        {trial.witnesses.map((w, i) => (
          <Reveal key={w.name} delay={i * 100}>
            <div className="witness">
              <div className="witness-stand">
                <span className="witness-emoji" aria-hidden="true">{w.emoji}</span>
                <span className="oath">✋ swears to tell the truth-ish</span>
              </div>
              <div className="witness-lines">
                <p className="witness-name">
                  {w.name} <span className="bubble-role">· {w.role}</span>
                </p>
                {w.lines.map((l) => (
                  <p key={l} className="transcript">“{l}”</p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </Section>

      {/* 5. EVIDENCE */}
      <Section id="evidence" step="V" title="The Evidence">
        <div className="exhibits">
          {trial.exhibits.map((ex, i) => (
            <Reveal key={ex.title} delay={i * 120}>
              <div className="exhibit" style={{ '--tilt': `${(i - 1) * 3}deg` }}>
                <span className="exhibit-tag">Exhibit {'ABC'[i]}</span>
                <span className="exhibit-emoji" aria-hidden="true">{ex.emoji}</span>
                <b>{ex.title}</b>
                <span className="exhibit-note">{ex.note}</span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={360}>
            <div className="exhibit chart-exhibit" style={{ '--tilt': '2deg' }}>
              <span className="exhibit-tag">Exhibit D</span>
              <b>Vibes of “{trial.subject.length > 24 ? trial.subject.slice(0, 22) + '…' : trial.subject}” over time</b>
              <VibesChart values={trial.vibes} />
              <span className="exhibit-note">peer-reviewed by a goose</span>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 6. JURY */}
      <Section id="jury" step="VI" title="The Jury Deliberates">
        <Reveal>
          <Jury
            jurors={trial.jurors}
            votes={votes}
            bribed={bribed}
            caught={caught}
            onBribe={bribe}
            locked={verdictShown}
          />
        </Reveal>
      </Section>

      {/* 7. VERDICT */}
      <Section id="verdict" step="VII" title="The Verdict">
        {!verdictShown ? (
          <div className="deliver">
            <p className="section-intro">The jury has made up its mind. Probably. Are you ready?</p>
            <button className={`gavel-btn ${delivering ? 'swinging' : ''}`} onClick={deliver} disabled={delivering}>
              <span className="gavel" aria-hidden="true">🔨</span> {delivering ? 'Order! Order!' : 'Deliver the verdict'}
            </button>
          </div>
        ) : (
          <div className={`verdict tone-${verdict.tone}`}>
            <div className="stamp" role="status">
              {verdict.stamp}
            </div>
            <p className="verdict-sub">{verdict.sub}</p>
            <p className="sentence">
              <b>{verdict.tone === 'guilty' ? 'Sentence:' : verdict.tone === 'innocent' ? 'Reward:' : 'Outcome:'}</b>{' '}
              {verdict.tone === 'guilty' ? `You are sentenced to ${sentence}.` : sentence}
            </p>
            <p className="signed">
              — {trial.judge.emoji} {trial.judge.name}
            </p>

            <div className="verdict-actions">
              {nextCourt ? (
                <button className="btn primary" onClick={onAppeal}>
                  ⬆️ Appeal to the {nextCourt.short}
                </button>
              ) : (
                <p className="final-word">There is no higher court. The Universe has spoken. 🌌</p>
              )}
              <button className="btn" onClick={() => downloadVerdictCard(trial, verdict, sentence)}>
                🖼️ Download verdict card
              </button>
              <button className="btn" onClick={copyLink}>
                🔗 Copy case link
              </button>
              <button className="btn ghost" onClick={onNewCase}>
                ⚖️ New case
              </button>
            </div>
          </div>
        )}
      </Section>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}
