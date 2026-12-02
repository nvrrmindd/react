import { useState } from 'react'
import { Link } from 'react-router'
import useOnlineStatus from '../hooks/useOnlineStatus'

export default function OfflinePage() {
  const online = useOnlineStatus()
  const [tried, setTried] = useState(false)

  function retry() {
    if (navigator.onLine) window.location.reload()
    else setTried(true)
  }

  return (
    <section className="offline-page">
      <h1>You are offline</h1>
      <p className="muted">
        This content needs the internet and was not saved yet. Pages and careers you already opened, your skill
        profiles, plans and saved careers are still available.
      </p>
      <div className="home-links">
        <button className="btn" onClick={retry}>Retry connection</button>
        <Link to="/careers" className="btn ghost">Careers list</Link>
        <Link to="/favorites" className="btn ghost">Saved careers</Link>
      </div>
      {tried && !online && <p className="field-error">Still no connection.</p>}
      {online && <p className="ok">Connection is back. Press Retry.</p>}
    </section>
  )
}
