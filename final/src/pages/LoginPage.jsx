import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { getAuthErrorMessage, useAuth } from '../context/AuthContext'
import FormField from '../components/FormField'
import Alert from '../components/Alert'
import { photoOf } from '../categoryTheme'

export default function LoginPage() {
  const { user, login, loginWithGoogle } = useAuth()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // after login go back to the page the user wanted (saved by ProtectedRoute)
  if (user) return <Navigate to={location.state?.from?.pathname || '/profile'} replace />

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function run(action) {
    setError('')
    setSubmitting(true)
    try {
      await action()
    } catch (err) {
      setError(getAuthErrorMessage(err))
      setSubmitting(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.password) return setError('Enter email and password.')
    run(() => login(form.email.trim(), form.password))
  }

  return (
    <section className="auth-card">
      <img src={photoOf('Operations', 'Senior')} alt="" className="auth-art" />
      <h1>Log in</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
        <FormField label="Password" name="password" type="password" autoComplete="current-password"
          value={form.password} onChange={handleChange} />
        <Alert type="error">{error}</Alert>
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Please wait…' : 'Log in'}
        </button>
        <button type="button" className="btn ghost" disabled={submitting} onClick={() => run(loginWithGoogle)}>
          Continue with Google
        </button>
      </form>
      <p className="muted small">
        No account yet? <Link to="/signup">Sign up</Link>
      </p>
    </section>
  )
}
