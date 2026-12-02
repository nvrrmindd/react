import { useState } from 'react'
import { Link } from 'react-router'
import useFavorites from '../hooks/useFavorites'
import StatusMessage from '../components/StatusMessage'

export default function FavoritesPage() {
  const { favorites, loading, error, isGuest, remove, saveNote } = useFavorites()

  return (
    <section>
      <h1>Favorites</h1>
      {isGuest && (
        <p className="notice">
          You are a guest — favorites are saved only in this browser. <Link to="/login">Log in</Link> to keep them in
          your account (they will be moved automatically).
        </p>
      )}
      {loading && <StatusMessage type="loading" text="Loading favorites…" />}
      {error && <StatusMessage type="error" text={error} />}
      {!loading && favorites.length === 0 && (
        <StatusMessage type="empty" text="No saved jobs yet. Press ♡ on a job to save it." />
      )}
      <div className="list">
        {favorites.map((fav) => (
          <FavoriteRow key={fav.jobId} fav={fav} onRemove={remove} onSaveNote={saveNote} />
        ))}
      </div>
    </section>
  )
}

function FavoriteRow({ fav, onRemove, onSaveNote }) {
  const [note, setNote] = useState(fav.note || '')
  const [saved, setSaved] = useState(false)
  const changed = note !== (fav.note || '')

  async function handleSave() {
    await onSaveNote(fav.jobId, note.trim())
    setSaved(true)
  }

  return (
    <div className="list-row">
      <div className="list-main">
        <Link to={`/jobs/${fav.jobId}`}><b>{fav.title}</b></Link>
        <span className="muted small"> · {fav.company} · ${fav.salary.toLocaleString()}</span>
        <div className="note">
          <input
            className="input"
            placeholder="Personal note (e.g. call HR on Monday)"
            value={note}
            maxLength={200}
            aria-label={`Note for ${fav.title}`}
            onChange={(e) => { setNote(e.target.value); setSaved(false) }}
          />
          <button className="btn ghost" onClick={handleSave} disabled={!changed}>Save note</button>
          {saved && !changed && <span className="small ok">Saved ✓</span>}
        </div>
      </div>
      <button className="btn ghost danger" onClick={() => onRemove(fav.jobId)}>Remove</button>
    </div>
  )
}
