import { useState } from 'react'
import { byId, HIGHLIGHTS, PLANETS, THINGS } from '../data/things'
import { formatCount, formatWeight, nounFor } from '../lib/format'
import Capybara, { ThingIcon } from './Capybara'
import { downloadCard } from './shareCard'

/** Final screen: you in capybaras, iPhones, bananas… + your weight on other planets. */
export default function Summary({ kg, unit, onRestart, onBack }) {
  const [copied, setCopied] = useState(false)
  const highlights = HIGHLIGHTS.map(byId).map((t) => {
    const count = kg / t.kg
    return { ...t, count, text: `${formatCount(count)} ${nounFor(t, count)}` }
  })
  const capy = highlights[0]
  const lighterThan = THINGS.filter((t) => t.kg > kg).length
  const heavierThan = THINGS.length - lighterThan
  const whale = byId('whale')
  const earth = byId('earth')
  const weightText = formatWeight(kg, unit)

  const copyLink = async () => {
    const url = `${location.origin}${location.pathname}?kg=${Math.round(kg * 10) / 10}&view=results`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt('Copy this link:', url)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="summary">
      <p className="summary-kicker">You weigh {weightText}, which is…</p>
      <h1 className="summary-title">
        <Capybara className="summary-capy" />
        {capy.text}
      </h1>

      <ul className="cards">
        {highlights.slice(1).map((t, i) => (
          <li key={t.id} className="card" style={{ animationDelay: `${i * 70}ms` }}>
            <span className="card-emoji">
              <ThingIcon thing={t} />
            </span>
            <strong>{formatCount(t.count)}</strong>
            <span>{nounFor(t, t.count)}</span>
          </li>
        ))}
        <li className="card" style={{ animationDelay: '420ms' }}>
          <span className="card-emoji">
            <ThingIcon thing={whale} />
          </span>
          <strong>{formatCount((kg / whale.kg) * 100)}%</strong>
          <span>of a blue whale</span>
        </li>
        <li className="card" style={{ animationDelay: '490ms' }}>
          <span className="card-emoji">
            <ThingIcon thing={earth} />
          </span>
          <strong>1 / {formatCount(earth.kg / kg)}</strong>
          <span>of planet Earth</span>
        </li>
      </ul>

      <h2 className="section-title">Your weight elsewhere</h2>
      <ul className="planets">
        {PLANETS.map((p) => (
          <li key={p.name}>
            <span>{p.emoji}</span> On {p.name}: <strong>{formatWeight(kg * p.g, unit)}</strong>
          </li>
        ))}
      </ul>
      <p className="ranking">
        You out-weighed <strong>{heavierThan}</strong> of {THINGS.length} things on the journey.{' '}
        {heavierThan >= 14 ? 'Capybaras fear you. Respectfully.' : 'The capybara wins this time.'}
      </p>

      <div className="summary-actions">
        <button
          className="start"
          onClick={() =>
            downloadCard({
              weightText,
              title: capy.text,
              lines: highlights.slice(1, 6).map((t) => `${t.emoji} ${t.text}`).concat(`🌕 ${formatWeight(kg * 0.165, unit)} on the Moon`),
            })
          }
        >
          Download my card
        </button>
        <button className="ghost" onClick={copyLink}>
          {copied ? 'Link copied ✓' : 'Copy link'}
        </button>
        <button className="ghost" onClick={onBack}>
          ← Back to the journey
        </button>
        <button className="ghost" onClick={onRestart}>
          Try another weight
        </button>
      </div>
    </section>
  )
}
