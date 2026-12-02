import { useState } from 'react'
import { Link } from 'react-router'
import useFavorites from '../hooks/useFavorites'
import StatusMessage from '../components/StatusMessage'

export default function FavoritesPage() {
  const { favorites, loading, error, isGuest, remove, saveNote } = useFavorites()

  return (
    <section>
      <header className="page-intro">
        <h1>Saved careers</h1>
        <p className="muted">A shortlist of careers you are thinking about, with your own notes.</p>
      </header>
      {isGuest && (
        <p className="notice">
          You are a guest, so saved careers stay only in this browser. <Link to="/login">Log in</Link> to keep them in
          your account (they will be moved automatically).
        </p>
      )}
      {loading && <StatusMessage type="loading" text="Loading saved careers…" />}
      {error && <StatusMessage type="error" text={error} />}
      {!loading && favorites.length === 0 && (
        <StatusMessage type="empty" text="Nothing saved yet. Press Save on a career to add it here." />
      )}
      <div className="list">
        {favorites.map((fav) => (
          <FavoriteRow key={fav.careerId} fav={fav} onRemove={remove} onSaveNote={saveNote} />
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
    await onSaveNote(fav.careerId, note.trim())
    setSaved(true)
  }

  return (
    <div className="list-row">
      <div className="list-main">
        <Link to={`/careers/${fav.careerId}`}><b>{fav.title}</b></Link>
        <span className="muted small"> · {fav.category} · {fav.level} · ${fav.salary.toLocaleString()}</span>
        <div className="note">
          <input
            className="input"
            placeholder="Personal note (e.g. ask a friend who works there)"
            value={note}
            maxLength={200}
            aria-label={`Note for ${fav.title}`}
            onChange={(e) => { setNote(e.target.value); setSaved(false) }}
          />
          <button className="btn ghost" onClick={handleSave} disabled={!changed}>Save note</button>
          {saved && !changed && <span className="small ok">Saved</span>}
        </div>
      </div>
      <button className="btn ghost danger" onClick={() => onRemove(fav.careerId)}>Remove</button>
    </div>
  )
}
