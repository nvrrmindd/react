import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <div className="home-links center">
        <Link to="/" className="btn">Home</Link>
        <Link to="/jobs" className="btn ghost">Browse jobs</Link>
      </div>
    </section>
  )
}
