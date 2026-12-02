import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import RootLayout from './layouts/RootLayout'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import OfflinePage from './pages/OfflinePage'
import NotFoundPage from './pages/NotFoundPage'

// Lazy loading: each page becomes a separate JS chunk, downloaded only when opened.
const AboutPage = lazy(() => import('./pages/AboutPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const SignupPage = lazy(() => import('./pages/SignupPage'))
const JobsPage = lazy(() => import('./pages/JobsPage'))
const JobDetailsPage = lazy(() => import('./pages/JobDetailsPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ResumesPage = lazy(() => import('./pages/ResumesPage'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))

export default function App() {
  return (
    <Routes>
      {/* shared layout: navbar + online indicator + <Suspense> + <Outlet/> */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />

        {/* nested routes: /jobs and dynamic /jobs/:id */}
        <Route path="jobs">
          <Route index element={<JobsPage />} />
          <Route path=":id" element={<JobDetailsPage />} />
        </Route>

        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="offline" element={<OfflinePage />} />

        {/* protected layout route: only for logged-in users */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="resumes" element={<ResumesPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
