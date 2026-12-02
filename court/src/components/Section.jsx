export default function Section({ id, step, title, children }) {
  return (
    <section className="trial-section" id={id} data-stage={id}>
      <div className="section-label">
        <span className="section-step">{step}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}
