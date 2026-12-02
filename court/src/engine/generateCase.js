import { CATEGORIES, COURTS, EXHIBITS, JURORS, WITNESSES } from './content'

/** string -> 32-bit number (same text = same number) */
export function hashString(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Small seeded random generator (mulberry32): same seed -> same "random" sequence. */
export function createRng(seed) {
  let a = seed >>> 0
  const rng = () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  rng.pick = (list) => list[Math.floor(rng() * list.length)]
  rng.int = (min, max) => min + Math.floor(rng() * (max - min + 1))
  rng.shuffle = (list) => {
    const copy = [...list]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }
  return rng
}

export function detectCategory(text) {
  const t = ` ${text.toLowerCase()} `
  let best = 'general'
  let bestHits = 0
  for (const [key, cat] of Object.entries(CATEGORIES)) {
    const hits = cat.keywords.filter((k) => t.includes(k)).length
    if (hits > bestHits) {
      best = key
      bestHits = hits
    }
  }
  return best
}

export const fill = (template, subject) => template.replaceAll('{s}', `“${subject}”`)

/** Builds the whole trial from text + appeal level. Pure & deterministic. */
export function generateCase(text, level = 0) {
  const clean = text.trim().replace(/\s+/g, ' ')
  const subject = clean.length > 70 ? clean.slice(0, 67) + '…' : clean
  const seed = hashString(clean.toLowerCase())
  const rng = createRng(seed + level * 7919)
  const categoryKey = detectCategory(clean)
  const cat = CATEGORIES[categoryKey]
  const court = COURTS[level]
  const judge = rng.pick(court.judges)

  const charges = rng.shuffle(cat.charges).slice(0, 2)
  const witnesses = rng.shuffle(WITNESSES).slice(0, 2).map((w) => ({ ...w, lines: w.lines.map((l) => fill(l, subject)) }))
  const exhibits = rng.shuffle(EXHIBITS).slice(0, 3)

  // base "guilt" 15–85, shifted by category (pets are hard to convict)
  const baseGuilt = Math.min(92, Math.max(8, rng.int(15, 85) + cat.bias))
  const jurors = JURORS.map((j) => ({ ...j, leaning: rng() * 100 }))

  // "vibes over time" chart for exhibit C
  const vibes = Array.from({ length: 8 }, () => rng.int(10, 100))

  return {
    id: `${seed}-${level}`,
    text: clean,
    subject,
    level,
    court,
    judge,
    categoryKey,
    category: cat,
    caseNo: `${2026}-${String(seed % 100000).padStart(5, '0')}${'ABCDE'[level]}`,
    charges,
    prosecution: cat.prosecution.map((l) => fill(l, subject)),
    defense: cat.defense.map((l) => fill(l, subject)),
    witnesses,
    exhibits,
    jurors,
    baseGuilt,
    vibes,
    sentenceGuilty: fill(rng.pick(cat.guilty), subject),
    sentenceInnocent: fill(rng.pick(cat.innocent), subject),
    objectionSeed: rng.int(0, 1000),
  }
}

/** Final verdict from jury votes. */
export function getVerdict(guiltyVotes, total = 12) {
  if (guiltyVotes === total) return { key: 'guilty-all', stamp: 'GUILTY', sub: 'Unanimously. Embarrassingly.', tone: 'guilty' }
  if (guiltyVotes === 0) return { key: 'free-all', stamp: 'NOT GUILTY', sub: '…and frankly iconic.', tone: 'innocent' }
  if (guiltyVotes * 2 === total) return { key: 'hung', stamp: 'HUNG JURY', sub: 'The court needs a nap. Case postponed forever.', tone: 'hung' }
  if (guiltyVotes * 2 > total) return { key: 'guilty', stamp: 'GUILTY', sub: `${guiltyVotes} to ${total - guiltyVotes}. The jury has spoken.`, tone: 'guilty' }
  return { key: 'free', stamp: 'NOT GUILTY', sub: `${total - guiltyVotes} to ${guiltyVotes}. You walk free.`, tone: 'innocent' }
}
