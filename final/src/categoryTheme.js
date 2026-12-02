// Illustration + colour for every career field (used by cards, details, home, dashboard).
import it from './assets/illustrations/it.svg'
import data from './assets/illustrations/data.svg'
import design from './assets/illustrations/design.svg'
import marketing from './assets/illustrations/marketing.svg'
import finance from './assets/illustrations/finance.svg'
import health from './assets/illustrations/health.svg'
import education from './assets/illustrations/education.svg'
import operations from './assets/illustrations/operations.svg'

export const categoryTheme = {
  IT: { image: it, color: '#2f5bd3', text: '#fff' },
  'Data & AI': { image: data, color: '#1f8a70', text: '#fff' },
  Design: { image: design, color: '#f4a7b9', text: '#18181b' },
  Marketing: { image: marketing, color: '#e85d3f', text: '#fff' },
  Finance: { image: finance, color: '#f2b134', text: '#18181b' },
  Healthcare: { image: health, color: '#7cc6a4', text: '#18181b' },
  Education: { image: education, color: '#c8e05a', text: '#18181b' },
  Operations: { image: operations, color: '#8fb3d9', text: '#18181b' },
}

export function themeOf(category) {
  return categoryTheme[category] || { image: it, color: '#18181b', text: '#fff' }
}
