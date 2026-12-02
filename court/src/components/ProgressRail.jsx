import { useEffect, useState } from 'react'

const STAGES = [
  ['case', 'Case'],
  ['judge', 'Judge'],
  ['arguments', 'Arguments'],
  ['witnesses', 'Witnesses'],
  ['evidence', 'Evidence'],
  ['jury', 'Jury'],
  ['verdict', 'Verdict'],
]

/** neal.fun-style side rail: shows where you are in the trial while scrolling. */
export default function ProgressRail({ trialId }) {
  const [active, setActive] = useState('case')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.stage))
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    document.querySelectorAll('[data-stage]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [trialId])

  const index = STAGES.findIndex(([id]) => id === active)

  return (
    <nav className="rail" aria-label="Trial progress">
      <div className="rail-line">
        <div className="rail-fill" style={{ height: `${(index / (STAGES.length - 1)) * 100}%` }} />
      </div>
      {STAGES.map(([id, label], i) => (
        <a
          key={id}
          href={`#${id}`}
          className={`rail-dot ${i <= index ? 'done' : ''} ${id === active ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <span className="rail-label">{label}</span>
        </a>
      ))}
      <div className="rail-mobile" style={{ width: `${((index + 1) / STAGES.length) * 100}%` }} />
    </nav>
  )
}
