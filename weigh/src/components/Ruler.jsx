import { THINGS } from '../data/things'
import { ThingIcon } from './Capybara'

/** Mini-map of the whole journey: every thing is a tick, "you" sits between the two closest weights. */
export default function Ruler({ kg, index, onPick }) {
  const last = THINGS.length - 1
  // position of "you" on the evenly spaced ruler (interpolated on a log scale between neighbours)
  let youPos = 0
  const after = THINGS.findIndex((t) => t.kg >= kg)
  if (after === -1) youPos = 1
  else if (after === 0) youPos = 0
  else {
    const a = THINGS[after - 1]
    const b = THINGS[after]
    const t = (Math.log(kg) - Math.log(a.kg)) / (Math.log(b.kg) - Math.log(a.kg))
    youPos = (after - 1 + t) / last
  }

  return (
    <div className="ruler">
      <div className="ruler-track">
        <div className="ruler-fill" style={{ width: `${(index / last) * 100}%` }} />
        {THINGS.map((t, i) => (
          <button
            key={t.id}
            className={`tick ${i === index ? 'is-current' : ''} ${i < index ? 'is-past' : ''}`}
            style={{ left: `${(i / last) * 100}%` }}
            onClick={() => onPick(i)}
            aria-label={`Go to ${t.name}`}
            title={t.name}
          >
            {i === index && <span className="tick-emoji"><ThingIcon thing={t} /></span>}
          </button>
        ))}
        <span className="you-marker" style={{ left: `${youPos * 100}%` }} title="You">
          🧍
        </span>
      </div>
      <div className="ruler-labels">
        <span>1 g</span>
        <span>the Sun</span>
      </div>
    </div>
  )
}
