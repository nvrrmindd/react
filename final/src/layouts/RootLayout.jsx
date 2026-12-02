import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import NavBar from '../components/NavBar'
import PwaStatus from '../components/PwaStatus'
import StatusMessage from '../components/StatusMessage'
import ErrorBoundary from '../components/ErrorBoundary'

export default function RootLayout() {
  const location = useLocation()
  return (
    <div className="app">
      <NavBar />
      <main className="container">
        <PwaStatus />
        <ErrorBoundary resetKey={location.pathname}>
          <Suspense fallback={<StatusMessage type="loading" text="Loading page…" />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <footer className="footer container muted small">SkillShift · React end-term project · numbers are a study model, not real statistics</footer>
    </div>
  )
}
