import { useState } from 'react'
import { Link, Navigate } from 'react-router'
import { getAuthErrorMessage, useAuth } from '../context/AuthContext'
import FormField from '../components/FormField'
import Alert from '../components/Alert'
import { photoOf } from '../categoryTheme'
import { validateEmail, validatePassword } from '../services/validation'

export default function SignupPage() {
  const { user, signup } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to="/profile" replace />

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validate() {
    const found = {}
    const emailError = validateEmail(form.email)
    const passwordError = validatePassword(form.password)
    if (emailError) found.email = emailError
    if (passwordError) found.password = passwordError
    if (form.password !== form.confirmPassword) found.confirmPassword = 'Passwords do not match.'
    return found
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setServerError('')
    setSubmitting(true)
    try {
      await signup(form.name.trim(), form.email.trim(), form.password)
    } catch (err) {
      setServerError(getAuthErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-card">
      <img src={photoOf('Operations', 'Senior')} alt="" className="auth-art" />
      <h1>Sign up</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField label="Name (optional)" name="name" autoComplete="name" value={form.name} onChange={handleChange} />
        <FormField label="Email" name="email" type="email" autoComplete="email" value={form.email}
          onChange={handleChange} error={errors.email} />
        <FormField label="Password" name="password" type="password" autoComplete="new-password" value={form.password}
          onChange={handleChange} error={errors.password} />
        <p className="small muted hint">At least 8 characters, one number and one special character.</p>
        <FormField label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password"
          value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        <Alert type="error">{serverError}</Alert>
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Sign up'}
        </button>
      </form>
      <p className="muted small">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  )
}
