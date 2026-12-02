import { Link } from 'react-router'
import credits from '../photoCredits.json'

export default function AboutPage() {
  return (
    <section className="page-narrow">
      <h1>About SkillShift</h1>
      <p className="lead">
        AI is changing which jobs are safe. SkillShift helps people whose work is being automated choose a new career
        and plan the switch step by step.
      </p>
      <h3>Data</h3>
      <ul>
        <li><b>Careers</b>: 120 careers (40 professions × 3 levels) with AI risk, salary, demand and skills. Search, 6 filters, sorting and pagination.</li>
        <li><b>Skill profiles</b>: what you can do now (create, read, update, delete), stored in your account.</li>
        <li><b>Transition plans</b>: profile + career → list of missing skills with progress.</li>
        <li><b>Saved careers</b>: bookmarks with personal notes (guests keep them in this browser).</li>
      </ul>
      <h3>How a plan is calculated</h3>
      <p>
        Readiness = skills you have + skills you ticked off, divided by all skills of the career.
        Each missing skill is about 40 hours of study, so weeks left = missing skills × 40 / your hours per week.
      </p>
      <p className="muted small">
        The numbers are a simplified model made for a study project, not real labour-market statistics.
      </p>
      <h3>Tech</h3>
      <p className="muted">React 19, React Router, Context API, Firebase Auth and Firestore, Service Worker (PWA).</p>
      <Link to="/careers" className="btn">Browse careers</Link>

      <h3>Photo credits</h3>
      <p className="muted small">Photos from Wikimedia Commons, used under their free licences.</p>
      <ul className="credits small">
        {credits.map((c) => (
          <li key={c.file}>
            <a href={c.source} target="_blank" rel="noreferrer">{c.file.split('/').pop()}</a> · {c.author} · {c.license}
          </li>
        ))}
      </ul>
    </section>
  )
}
