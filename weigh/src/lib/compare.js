import { formatCount, nounFor } from './format'

/**
 * Compares you with a thing and returns the sentence shown on screen.
 * ratio > 1 -> you are heavier.
 */
export function compare(personKg, thing) {
  const ratio = personKg / thing.kg
  if (ratio >= 0.8 && ratio <= 1.25) {
    return {
      kind: 'twins',
      ratio,
      count: ratio,
      lead: 'Weight twins!',
      text: `You and ${article(thing)} weigh almost exactly the same.`,
    }
  }
  if (ratio > 1) {
    return {
      kind: 'heavier',
      ratio,
      count: ratio,
      lead: 'You weigh as much as',
      big: formatCount(ratio),
      noun: nounFor(thing, ratio),
    }
  }
  const times = 1 / ratio
  return {
    kind: 'lighter',
    ratio,
    count: times,
    lead: `${capital(article(thing))} weighs as much as`,
    big: formatCount(times),
    noun: Math.abs(times - 1) < 0.05 ? 'you' : 'of you',
  }
}

export function article(thing) {
  if (thing.name.startsWith('The ') || thing.id === 'earth') return thing.name.replace(/^The /, 'the ')
  if (thing.id === 'eiffel') return 'the Tokyo Tower'
  const single = nounFor(thing, 1)
  return `${/^[aeiouAEIO]/.test(single) ? 'an' : 'a'} ${single}`
}

const capital = (s) => s[0].toUpperCase() + s.slice(1)

/**
 * Display sizes (px) for you and the thing, so the bigger one fills the stage.
 * Visible size grows with the cube root of mass (mass ~ volume ~ size³).
 */
export function sizes(personKg, thingKg, stageW, stageH) {
  const rel = Math.cbrt(thingKg / personKg) * 0.78 // emoji height relative to your height
  const maxPerson = Math.min(stageH * 0.66, (stageW * 0.4) / 0.33)
  const maxThing = Math.min(stageH * 0.66, stageW * 0.48)
  const personH = Math.min(maxPerson, maxThing / rel)
  return { personH, thingH: personH * rel }
}
