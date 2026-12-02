import { useState } from 'react'
import { LB_PER_KG } from '../data/things'
import { useEffect } from 'react'
import Capybara, { imgUrl } from './Capybara'
import { AVATARS } from './Person'

const WORDS = ['capybaras?', 'iPhones?', 'bananas?', 'baursaks?', 'elephants?', 'everything?']

const PRESETS = [
  { emoji: '🐈', label: 'a cat', kg: 4.5 },
  { emoji: '🧒', label: 'a kid', kg: 25 },
  { emoji: '🐑', label: 'a sheep', kg: 60 },
  { emoji: '🐻', label: 'a bear', kg: 300 },
]

/** Start screen: type your weight (kg or lb) and go. */
export default function Intro({ initialKg, unit, onUnit, avatar, onAvatar, onStart }) {
  const [word, setWord] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 1600)
    return () => clearInterval(id)
  }, [])
  const toUnit = (kg) => Math.round(unit === 'kg' ? kg : kg * LB_PER_KG)
  const [value, setValue] = useState(String(toUnit(initialKg)))
  const max = unit === 'kg' ? 300 : 660

  const kg = unit === 'kg' ? Number(value) : Number(value) / LB_PER_KG
  const valid = Number.isFinite(kg) && kg >= 1 && kg <= 1000

  const switchUnit = (next) => {
    if (next === unit) return
    const n = Number(value) || 0
    setValue(String(Math.round(next === 'lb' ? n * LB_PER_KG : n / LB_PER_KG)))
    onUnit(next)
  }

  const submit = (e) => {
    e.preventDefault()
    if (valid) onStart(kg)
  }

  return (
    <section className="intro">
      <div className="intro-hero" aria-hidden="true">
        <img src={imgUrl('banana')} alt="" />
        <img src={imgUrl('iphone')} alt="" />
        <span className="hero-main">
          <Capybara />
        </span>
        <img src={imgUrl('elephant')} alt="" />
        <img src={imgUrl('earth')} alt="" />
      </div>
      <h1>
        How much do you weigh in{' '}
        <em key={word} className="rotating">
          {WORDS[word]}
        </em>
      </h1>
      <p className="lead">
        Type your weight and take a trip from a paperclip to the Sun — with you drawn to scale next to everything.
      </p>

      <form className="weight-form" onSubmit={submit}>
        <div className="weight-row">
          <label className="sr-only" htmlFor="weight">
            Your weight
          </label>
          <input
            id="weight"
            className="weight-input"
            type="number"
            inputMode="decimal"
            min="1"
            max="2000"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <div className="unit-toggle" role="group" aria-label="Unit">
            {['kg', 'lb'].map((u) => (
              <button type="button" key={u} className={unit === u ? 'is-on' : ''} aria-pressed={unit === u} onClick={() => switchUnit(u)}>
                {u}
              </button>
            ))}
          </div>
        </div>
        <div className="avatars" role="group" aria-label="Pick your figure">
          {AVATARS.map((a) => (
            <button type="button" key={a.id} className={avatar === a.id ? 'is-on' : ''} aria-pressed={avatar === a.id} onClick={() => onAvatar(a.id)} title={a.label}>
              <img src={imgUrl(a.id)} alt={a.label} />
            </button>
          ))}
        </div>
        <input
          className="slider"
          type="range"
          min="1"
          max={max}
          value={Math.min(max, Number(value) || 1)}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Weight slider"
        />
        {!valid && <p className="error">Pick something between 1 and 1000 kg — we compare humans, not planets. Yet.</p>}
        <button className="start" type="submit" disabled={!valid}>
          Start the journey →
        </button>
      </form>

      <p className="presets">
        or weigh{' '}
        {PRESETS.map((p) => (
          <button key={p.label} type="button" onClick={() => onStart(p.kg)}>
            {p.emoji} {p.label}
          </button>
        ))}
      </p>
      <p className="privacy">🔒 Your weight never leaves this browser.</p>
    </section>
  )
}
