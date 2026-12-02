import { useEffect, useRef, useState } from 'react'
import { THINGS } from '../data/things'
import { compare, sizes } from '../lib/compare'
import { formatWeight } from '../lib/format'
import { imgUrl, ThingIcon } from './Capybara'
import Person from './Person'
import Ruler from './Ruler'

const PILE_MAX = 24

/** One stage = you + one thing, drawn to scale. Arrows / keys / swipe move along the list. */
export default function Journey({ kg, unit, avatar, index, onIndex, onFinish, sound }) {
  const thing = THINGS[index]
  const cmp = compare(kg, thing)
  const stageRef = useRef(null)
  const [stage, setStage] = useState({ w: 800, h: 400 })
  const touch = useRef(null)

  // measure the stage so sizes always fit the screen
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setStage({ w: width, h: height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // preload the next pictures so they appear instantly
  useEffect(() => {
    THINGS.slice(index + 1, index + 3).forEach((t) => {
      if (t.id !== 'capybara') new Image().src = imgUrl(t.id)
    })
  }, [index])

  const go = (next) => {
    if (next < 0) return
    if (next >= THINGS.length) return onFinish()
    sound.pop()
    onIndex(next)
  }

  // keyboard: ← →
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return
      if (e.key === 'ArrowRight') go(index + 1)
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const { personH, thingH } = sizes(kg, thing.kg, stage.w, stage.h)
  const personTiny = personH < 10
  const thingTiny = thingH < 14
  const heavier = cmp.kind === 'heavier'
  const pileCount = Math.min(PILE_MAX, Math.max(1, Math.floor(cmp.count)))
  const pileRest = Math.floor(cmp.count) - pileCount

  return (
    <section
      className={`journey ${thing.space ? 'is-space' : ''}`}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        touch.current = null
        if (Math.abs(dx) > 50) go(dx < 0 ? index + 1 : index - 1)
      }}
    >
      <div className="info" key={thing.id}>
        <p className="counter">
          {index + 1} / {THINGS.length}
        </p>
        <h2 className="thing-name">{thing.name}</h2>
        <p className="thing-weight">{formatWeight(thing.kg, unit)}</p>

        {cmp.kind === 'twins' ? (
          <p className="sentence">
            <strong className="twins">{cmp.lead}</strong> {cmp.text}
          </p>
        ) : (
          <p className="sentence">
            {cmp.lead} <strong className="big-number">{cmp.big}</strong> {cmp.noun}
          </p>
        )}

        {cmp.count < 1e6 && (
          <div className="pile" aria-hidden="true">
            {Array.from({ length: pileCount }, (_, i) => (
              <span key={i} style={{ animationDelay: `${Math.min(i, 30) * 18}ms` }}>
                {heavier || cmp.kind === 'twins' ? <ThingIcon thing={thing} /> : <Person avatar={avatar} />}
              </span>
            ))}
            {pileRest > 0 && <b>+{pileRest.toLocaleString('en-US')}</b>}
          </div>
        )}
        <p className="fact">{thing.fact}</p>
      </div>

      <div className="stage">
        <div className="figures" ref={stageRef}>
          <figure className="figure figure-you">
            {personTiny && <span className="pointer">you are here ↓</span>}
            <div
              className={`person ${personTiny ? 'is-dot' : ''}`}
              style={personTiny ? undefined : { height: personH }}
            >
              {personTiny ? <i className="dot" /> : <Person avatar={avatar} />}
            </div>
            <figcaption>
              You <span>{formatWeight(kg, unit)}</span>
            </figcaption>
          </figure>

          <figure className="figure figure-thing" key={thing.id}>
            {thingTiny && <span className="pointer">{thing.name.toLowerCase()} ↓</span>}
            <div className="thing" style={{ fontSize: Math.max(thingH, 6), height: Math.max(thingH, 6) }}>
              <ThingIcon thing={thing} />
            </div>
            <figcaption>
              {thing.name} <span>{formatWeight(thing.kg, unit)}</span>
            </figcaption>
          </figure>
        </div>
        <div className="ground" />
      </div>

      <nav className="controls" aria-label="Journey controls">
        <button className="round" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous">
          ←
        </button>
        <Ruler kg={kg} index={index} onPick={(i) => go(i)} />
        <button className="round primary" onClick={() => go(index + 1)} aria-label={index === THINGS.length - 1 ? 'See results' : 'Next'}>
          {index === THINGS.length - 1 ? '★' : '→'}
        </button>
      </nav>
    </section>
  )
}
