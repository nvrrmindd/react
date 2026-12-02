import { useEffect, useState } from 'react'
import useOnlineStatus from '../hooks/useOnlineStatus'

/** Online/offline indicator + service worker registration + "new version" button. */
export default function PwaStatus() {
  const online = useOnlineStatus()
  const [newWorker, setNewWorker] = useState(null)

  useEffect(() => {
    if (!('serviceWorker' in navigator) || import.meta.env.DEV) return
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').then((registration) => {
      if (registration.waiting && navigator.serviceWorker.controller) setNewWorker(registration.waiting)
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) setNewWorker(worker)
        })
      })
    })
  }, [])

  function updateApp() {
    navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload())
    newWorker.postMessage('update')
  }

  return (
    <div className="pwa-status">
      <span className={`net-indicator ${online ? 'on' : 'off'}`} role="status">
        <span className="dot" aria-hidden="true" /> {online ? 'Online' : 'Offline — showing saved data'}
      </span>
      {newWorker && (
        <span className="update-notice">
          New version available{' '}
          <button className="btn small-btn" onClick={updateApp}>
            Update
          </button>
        </span>
      )}
    </div>
  )
}
