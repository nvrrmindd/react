import { Link } from 'react-router'
import heroImage from '../assets/hero.jpg'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
  const { user } = useAuth()
  return (
    <section>
      <div className="home-hero">
        <div>
          <h1>Find an IT job that AI won't replace</h1>
          <p className="muted">
            Browse 120 vacancies with an <b>AI risk</b> score, keep your resumes in one place and apply in one click.
            We compare your resume with the job and show your <b>match score</b> right away.
          </p>
          <div className="home-links">
            <Link to="/jobs" className="btn">Browse jobs</Link>
            <Link to="/jobs?aiRisk=Low&sort=salary-desc" className="btn ghost">Safest jobs</Link>
            {user ? (
              <Link to="/resumes" className="btn ghost">My resumes</Link>
            ) : (
              <Link to="/signup" className="btn ghost">Create account</Link>
            )}
          </div>
        </div>
        <img src={heroImage} alt="A team of developers working on laptops" className="home-image" />
      </div>

      <div className="steps">
        <div className="step"><b>1. Search</b><p className="muted">Search and filter jobs by level, AI risk, city, type and salary.</p></div>
        <div className="step"><b>2. Create a resume</b><p className="muted">Add one or more resumes with your skills and expected salary.</p></div>
        <div className="step"><b>3. Apply</b><p className="muted">Get an instant match score and status: Interview, Under review or Rejected.</p></div>
      </div>
    </section>
  )
}
