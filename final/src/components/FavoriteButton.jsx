import { useState } from 'react'
import useFavorites from '../hooks/useFavorites'

export default function FavoriteButton({ career }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const [busy, setBusy] = useState(false)
  const saved = isFavorite(career.id)

  async function handleClick(e) {
    e.preventDefault() // the button is inside a card <Link>
    e.stopPropagation()
    setBusy(true)
    try {
      await toggleFavorite(career)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      className={`fav-btn${saved ? ' saved' : ''}`}
      onClick={handleClick}
      disabled={busy}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${career.title} from saved` : `Save ${career.title}`}
    >
      {saved ? 'Saved' : 'Save'}
    </button>
  )
}
