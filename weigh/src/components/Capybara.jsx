/** There is no capybara emoji (🦫 is a beaver!), so here is a hand-made one. viewBox ratio 1.4 : 1 */
export default function Capybara({ className = '' }) {
  return (
    <svg className={`capy ${className}`} viewBox="0 0 140 100" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      {/* back legs */}
      <rect x="104" y="70" width="13" height="28" rx="5" fill="#7d4f2e" />
      <rect x="44" y="70" width="13" height="28" rx="5" fill="#7d4f2e" />
      {/* body */}
      <rect x="30" y="30" width="104" height="54" rx="27" fill="#a8703f" />
      {/* front legs */}
      <rect x="56" y="72" width="13" height="26" rx="5" fill="#8f5d34" />
      <rect x="114" y="72" width="13" height="26" rx="5" fill="#8f5d34" />
      {/* head */}
      <rect x="4" y="16" width="62" height="44" rx="19" fill="#b57b48" />
      {/* ear */}
      <ellipse cx="52" cy="17" rx="7" ry="6" fill="#7d4f2e" />
      {/* eye (sleepy, chill) */}
      <path d="M33 31 Q37 34 41 31" stroke="#2b1d12" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* snout + nose */}
      <rect x="4" y="34" width="22" height="22" rx="10" fill="#9b6539" />
      <ellipse cx="10" cy="40" rx="3.2" ry="2.4" fill="#2b1d12" />
      <path d="M8 49 Q13 52 18 49" stroke="#2b1d12" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* cheek */}
      <circle cx="36" cy="44" r="4" fill="#e39a7b" opacity="0.55" />
    </svg>
  )
}

export const imgUrl = (name) => `${import.meta.env.BASE_URL}img/${name}.webp`

/** Renders a thing as a 3D picture (transparent PNG/WebP), or as the custom capybara drawing. */
export function ThingIcon({ thing }) {
  if (thing.id === 'capybara') return <Capybara />
  return <img className="pic" src={imgUrl(thing.id)} alt="" draggable="false" />
}
