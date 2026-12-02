import { useEffect, useState } from 'react'
import Intro from './components/Intro'
import Journey from './components/Journey'
import Capybara from './components/Capybara'
import Summary from './components/Summary'
import { THINGS } from './data/things'
import useLocalStorage from './hooks/useLocalStorage'
import useSound from './hooks/useSound'

/** Reads ?kg=70&at=capybara&view=results so a journey can be shared as a link. */
function readUrl() {
  const p = new URLSearchParams(location.search)
  const kg = Number(p.get('kg'))
  if (!Number.isFinite(kg) || kg < 1 || kg > 1000) return null
  const at = Math.max(0, THINGS.findIndex((t) => t.id === p.get('at')))
  return { kg, index: at, view: p.get('view') === 'results' ? 'results' : 'journey' }
}

/** Sky colour changes as you travel: morning blue → sunset → deep space. */
function skyFor(view, index) {
  if (view !== 'journey') return { '--sky-top': '#cfe6ff', '--sky-bottom': '#fff7ea', '--ground': '#a8d68f' }
  const thing = THINGS[index]
  if (thing.space) return { '--sky-top': '#05081c', '--sky-bottom': '#1d2160', '--ground': '#2a2f5a' }
  const t = index / (THINGS.length - 4)
  const hue = 205 - t * 175
  return {
    '--sky-top': `hsl(${hue} 80% ${84 - t * 6}%)`,
    '--sky-bottom': `hsl(${hue + 25} 85% 96%)`,
    '--ground': `hsl(${100 - t * 55} 45% ${68 - t * 6}%)`,
  }
}

export default function App() {
  const fromUrl = readUrl()
  const [view, setView] = useState(fromUrl?.view ?? 'intro')
  const [kg, setKg] = useState(fromUrl?.kg ?? 70)
  const [index, setIndex] = useState(fromUrl?.index ?? 0)
  const [unit, setUnit] = useLocalStorage('wic-unit', 'kg')
  const [soundOn, setSoundOn] = useLocalStorage('wic-sound', true)
  const [avatar, setAvatar] = useLocalStorage('wic-avatar', 'person')
  const sound = useSound(soundOn)

  // keep the address bar shareable
  useEffect(() => {
    const p = new URLSearchParams()
    if (view !== 'intro') {
      p.set('kg', String(Math.round(kg * 10) / 10))
      if (view === 'journey') p.set('at', THINGS[index].id)
      else p.set('view', 'results')
    }
    const qs = p.toString()
    history.replaceState(null, '', qs ? `?${qs}` : location.pathname)
  }, [view, kg, index])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  const start = (value) => {
    setKg(value)
    setIndex(0)
    setView('journey')
    sound.pop()
  }

  const finish = () => {
    setView('results')
    sound.fanfare()
  }

  return (
    <div className={`app view-${view}`} style={skyFor(view, index)}>
      <div className="stars" aria-hidden="true" />
      <header className="topbar">
        <button className="brand" onClick={() => setView('intro')} aria-label="Weight in Everything — start over">
          <Capybara className="brand-capy" /> <span>Weight in Everything</span>
        </button>
        <div className="topbar-actions">
          {view === 'journey' && (
            <button className="pill" onClick={finish}>
              Skip to results
            </button>
          )}
          <button className="pill icon" onClick={() => setSoundOn(!soundOn)} aria-label={soundOn ? 'Mute sounds' : 'Turn sounds on'}>
            {soundOn ? '🔊' : '🔇'}
          </button>
        </div>
      </header>

      <main className="main">
        {view === 'intro' && <Intro initialKg={kg} unit={unit} onUnit={setUnit} avatar={avatar} onAvatar={setAvatar} onStart={start} />}
        {view === 'journey' && <Journey kg={kg} unit={unit} avatar={avatar} index={index} onIndex={setIndex} onFinish={finish} sound={sound} />}
        {view === 'results' && (
          <Summary
            kg={kg}
            unit={unit}
            onRestart={() => setView('intro')}
            onBack={() => {
              setIndex(THINGS.length - 1)
              setView('journey')
            }}
          />
        )}
      </main>
    </div>
  )
}
