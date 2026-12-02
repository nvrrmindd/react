import { useState } from 'react'
import useFavorites from '../hooks/useFavorites'

export default function FavoriteButton({ job, withText = false }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const [busy, setBusy] = useState(false)
  const saved = isFavorite(job.id)

  async function handleClick(e) {
    e.preventDefault() // the button is inside a card <Link>
    e.stopPropagation()
    setBusy(true)
    try {
      await toggleFavorite(job)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      className={`fav-btn${saved ? ' saved' : ''}${withText ? ' with-text' : ''}`}
      onClick={handleClick}
      disabled={busy}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from favorites' : 'Add to favorites'}
    >
      {saved ? '♥' : '♡'}
      {withText && <span>{saved ? 'Saved' : 'Save'}</span>}
    </button>
  )
}
