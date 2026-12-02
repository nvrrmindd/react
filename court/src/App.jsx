import { useCallback, useEffect, useMemo, useState } from 'react'
import Hero from './components/Hero'
import Trial from './components/Trial'
import ProgressRail from './components/ProgressRail'
import Precedents from './components/Precedents'
import { generateCase } from './engine/generateCase'
import useLocalStorage from './hooks/useLocalStorage'
import useSound from './hooks/useSound'

function readUrlCase() {
  const params = new URLSearchParams(window.location.search)
  const text = params.get('case')
  const level = Math.min(4, Math.max(0, Number(params.get('level')) || 0))
  return text ? { text, level } : null
}

export default function App() {
  const [caseInput, setCaseInput] = useState(readUrlCase) // { text, level } | null
  const [soundOn, setSoundOn] = useLocalStorage('court-sound', true)
  const [history, setHistory] = useLocalStorage('court-precedents', [])
  const sound = useSound(soundOn)

  // the whole trial is derived from text + level (same input -> same trial)
  const trial = useMemo(() => (caseInput ? generateCase(caseInput.text, caseInput.level) : null), [caseInput])

  // theme changes with the court level: paper -> wood -> neon -> space -> cosmos
  useEffect(() => {
    document.body.dataset.theme = trial ? trial.court.theme : 'paper'
  }, [trial])

  // keep the URL shareable and in sync
  useEffect(() => {
    const url = new URL(window.location.href)
    url.search = caseInput ? new URLSearchParams({ case: caseInput.text, level: caseInput.level }).toString() : ''
    window.history.replaceState(null, '', url)
  }, [caseInput])

  const scrollToCase = () =>
    setTimeout(() => document.getElementById('case')?.scrollIntoView({ behavior: 'smooth' }), 60)

  const openCase = useCallback(
    (text, level = 0) => {
      sound.gavel()
      setCaseInput({ text, level })
      scrollToCase()
    },
    [sound]
  )

  const appeal = () => {
    setCaseInput((prev) => ({ ...prev, level: prev.level + 1 }))
    sound.fanfare()
    scrollToCase()
  }

  const newCase = () => {
    setCaseInput(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => document.getElementById('case-input')?.focus(), 400)
  }

  const saveVerdict = useCallback(
    ({ trial: t, verdict }) => {
      setHistory((prev) =>
        [
          {
            id: t.id,
            at: Date.now(),
            text: t.text,
            subject: t.subject,
            level: t.level,
            court: t.court.short,
            judgeEmoji: t.judge.emoji,
            stamp: verdict.stamp,
            tone: verdict.tone,
          },
          ...prev.filter((p) => p.id !== t.id),
        ].slice(0, 12)
      )
    },
    [setHistory]
  )

  return (
    <div className="app">
      <div className="stars" aria-hidden="true" />
      <button
        className="sound-toggle"
        onClick={() => setSoundOn((on) => !on)}
        aria-label={soundOn ? 'Mute sounds' : 'Turn sounds on'}
        title={soundOn ? 'Mute' : 'Sound on'}
      >
        {soundOn ? '🔊' : '🔇'}
      </button>

      <Hero onSubmit={(text) => openCase(text, 0)} />

      {trial && (
        <>
          <ProgressRail trialId={trial.id} />
          <div className={`level-banner level-${trial.level}`}>
            <span>Now in session</span>
            <b>{trial.court.name}</b>
            {trial.level > 0 && <span className="appeal-count">Appeal #{trial.level}</span>}
          </div>
          <Trial
            key={trial.id}
            trial={trial}
            sound={sound}
            onAppeal={appeal}
            onNewCase={newCase}
            onVerdict={saveVerdict}
          />
        </>
      )}

      <Precedents items={history} onOpen={openCase} onClear={() => setHistory([])} />

      <footer className="footer">
        <p>
          Court of Everything · No real laws were harmed. Verdicts are legally binding in 0 countries.
        </p>
        <p className="small">100% front-end · made with React · bonus AI-only project</p>
      </footer>
    </div>
  )
}
