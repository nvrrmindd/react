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
const CareersPage = lazy(() => import('./pages/CareersPage'))
const CareerDetailsPage = lazy(() => import('./pages/CareerDetailsPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const SkillProfilesPage = lazy(() => import('./pages/SkillProfilesPage'))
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

        {/* nested routes: /careers and dynamic /careers/:id */}
        <Route path="careers">
          <Route index element={<CareersPage />} />
          <Route path=":id" element={<CareerDetailsPage />} />
        </Route>

        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="offline" element={<OfflinePage />} />

        {/* protected layout route: only for logged-in users */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="skills" element={<SkillProfilesPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
