/** Reusable labelled input with error text (accessible: label htmlFor + aria-invalid + aria-describedby). */
export default function FormField({ label, name, error, as = 'input', children, ...props }) {
  const Tag = as
  const errorId = `${name}-error`
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag
        className="input"
        name={name}
        id={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {children}
      </Tag>
      {error && (
        <small className="field-error" id={errorId}>
          {error}
        </small>
      )}
    </div>
  )
}
