import { Link } from 'react-router'

/** Reusable loading / error / empty block. */
export default function StatusMessage({ type, text, onRetry }) {
  const offline = type === 'error' && !navigator.onLine
  return (
    <div className={`status ${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <div className="spinner" aria-hidden="true" />}
      <p>{text}</p>
      {offline && (
        <p className="small">
          You are offline. <Link to="/offline">What can I do?</Link>
        </p>
      )}
      {onRetry && (
        <button className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
