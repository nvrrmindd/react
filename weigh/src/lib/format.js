const WORDS = [
  [1e24, 'septillion'],
  [1e21, 'sextillion'],
  [1e18, 'quintillion'],
  [1e15, 'quadrillion'],
  [1e12, 'trillion'],
  [1e9, 'billion'],
  [1e6, 'million'],
]

/** Human friendly count: 0.0004 / 3.4 / 128 / 12,400 / 3.2 million / 4.1 × 10³⁰ */
export function formatCount(n) {
  if (!Number.isFinite(n)) return '∞'
  if (n >= 1e27) {
    const exp = Math.floor(Math.log10(n))
    return `${(n / 10 ** exp).toFixed(1)} × 10${toSuperscript(exp)}`
  }
  for (const [value, word] of WORDS) {
    if (n >= value) return `${trim(n / value, n / value < 10 ? 1 : 0)} ${word}`
  }
  if (n >= 1000) return Math.round(n).toLocaleString('en-US')
  if (n >= 100) return String(Math.round(n))
  if (n >= 10) return trim(n, 1)
  if (n >= 1) return trim(n, 2)
  if (n >= 0.01) return trim(n, 3)
  // tiny fractions: 0.0000012 -> "0.0000012"
  return n.toPrecision(2).replace(/e-(\d+)/, (_, e) => ` × 10⁻${toSuperscript(e)}`)
}

const trim = (n, digits) => String(Number(n.toFixed(digits)))

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' }
const toSuperscript = (num) => String(num).split('').map((c) => SUP[c] ?? c).join('')

/** Weight with a sensible unit: 1 g / 450 kg / 11 t / 7.3 × 10¹⁹ t */
export function formatWeight(kg, unit = 'kg') {
  if (unit === 'lb') {
    const lb = kg * 2.20462
    if (lb < 1) return `${formatCount(lb * 16)} oz`
    if (lb < 20000) return `${formatCount(lb)} lb`
    return `${formatCount(lb / 2000)} tons`
  }
  if (kg < 1) return `${formatCount(kg * 1000)} g`
  if (kg < 10000) return `${formatCount(kg)} kg`
  return `${formatCount(kg / 1000)} tonnes`
}

/** Correct "1 banana" vs "3 bananas". */
export function nounFor(thing, count) {
  if (Math.abs(count - 1) >= 0.05) return thing.plural
  const single = thing.name.replace(/^The /, '')
  // keep brand / proper names (iPhone, MacBook, T. rex, Earth) as they are
  return thing.plural[0] === thing.plural[0].toLowerCase() ? single[0].toLowerCase() + single.slice(1) : single
}
