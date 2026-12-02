import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
  const { user } = useAuth()
  return (
    <section>
      <div className="home-hero">
        <div>
          <p className="eyebrow">Career planning for the AI era</p>
          <h1>Is AI coming for your job? Plan the move before it does.</h1>
          <p className="lead">
            Look up how much of a profession AI can already do, pick a safer one, compare it with your skills and
            follow a step-by-step plan until you are ready to switch.
          </p>
          <div className="home-links">
            <Link to="/careers?sort=risk" className="btn">Find safer careers</Link>
            {user ? (
              <Link to="/skills" className="btn ghost">My skills</Link>
            ) : (
              <Link to="/signup" className="btn ghost">Create account</Link>
            )}
          </div>
        </div>
        <ol className="how">
          <li>
            <b>Check the risk</b>
            <span>Each of 120 careers shows the share of tasks AI can do, demand forecast and salary.</span>
          </li>
          <li>
            <b>Describe your skills</b>
            <span>Create a skill profile: what you know and how many hours a week you can study.</span>
          </li>
          <li>
            <b>Build a plan</b>
            <span>We list the missing skills. Tick them off as you learn and watch your readiness grow.</span>
          </li>
        </ol>
      </div>

      <div className="quick-links">
        <Link to="/careers?aiRisk=High&sort=salary-desc">Careers most at risk →</Link>
        <Link to="/careers?demand=High&sort=growth">Fastest growing →</Link>
        <Link to="/careers?format=Remote">Remote-friendly →</Link>
        <Link to="/dashboard">Market overview →</Link>
      </div>
    </section>
  )
}
