// Photos for every career field (3 per field: one per level). Files live in public/images/careers,
// so the service worker caches them like other static files. Credits: src/photoCredits.json.
const BASE = import.meta.env.BASE_URL + 'images/careers/'

const slug = {
  IT: 'it',
  'Data & AI': 'data',
  Design: 'design',
  Marketing: 'marketing',
  Finance: 'finance',
  Healthcare: 'health',
  Education: 'education',
  Operations: 'operations',
}

const levelIndex = { Entry: 1, Middle: 2, Senior: 3 }

export const CATEGORY_NAMES = Object.keys(slug)

/** Photo for a field (and level, so cards of the same field look different). */
export function photoOf(category, level = 'Entry') {
  return `${BASE}${slug[category] || 'it'}-${levelIndex[level] || 1}.jpg`
}
