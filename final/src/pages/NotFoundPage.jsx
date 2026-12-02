import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="sticker tilt-right">Lost?</span>
      <h1>404</h1>
      <p>This page does not exist. Even AI could not find it.</p>
      <div className="home-links center">
        <Link to="/" className="btn">Home</Link>
        <Link to="/careers" className="btn ghost">Browse careers</Link>
      </div>
    </section>
  )
}
