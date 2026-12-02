import { Link } from 'react-router'

export default function AboutPage() {
  return (
    <section className="page-narrow">
      <h1>About AI Era Jobs</h1>
      <p>
        <b>AI Era Jobs</b> is a job board for IT vacancies in the age of AI. Every vacancy has an <b>AI risk</b> level
        (how much of the work can be automated) and the AI tools the team uses.
      </p>
      <h3>Data entities</h3>
      <ul>
        <li><b>Jobs</b> — 120 vacancies from the Jobs API with search, 5 filters, sorting and pagination.</li>
        <li><b>Resumes</b> — your resumes (create, read, update, delete), stored in your account.</li>
        <li><b>Applications</b> — you apply to a job with a resume; the app calculates a match score and a status.</li>
        <li><b>Favorites</b> — saved jobs with personal notes (guests keep them in this browser).</li>
      </ul>
      <h3>How the match score works</h3>
      <p>Skills overlap (60 points) + level match (20) + salary fit (20). 70+ → Interview, 40–69 → Under review, below 40 → Rejected.</p>
      <h3>Tech</h3>
      <p className="muted">React 19, React Router, Context API, Firebase Auth + Firestore, Service Worker (PWA).</p>
      <Link to="/jobs" className="btn">Browse jobs</Link>
    </section>
  )
}
