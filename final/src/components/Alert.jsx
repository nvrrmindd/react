/** Success / error feedback after an action. */
export default function Alert({ type = 'success', children, onClose }) {
  if (!children) return null
  return (
    <div className={`alert alert-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span>{children}</span>
      {onClose && (
        <button className="alert-close" onClick={onClose} aria-label="Close message">
          ×
        </button>
      )}
    </div>
  )
}
