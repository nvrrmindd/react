// Reusable validation rules (used by signup and resume forms).

export function validateEmail(email) {
  if (!email.trim()) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return 'Enter a valid email, e.g. name@mail.com.'
  return ''
}

export function validatePassword(password) {
  if (password.length < 8) return 'Password must be at least 8 characters.'
  if (!/\d/.test(password)) return 'Password must contain at least one number.'
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password must contain at least one special character (!@#$…).'
  return ''
}

export function validateResume(values) {
  const errors = {}
  if (values.title.trim().length < 3) errors.title = 'Title must be at least 3 characters.'
  if (values.skills.length === 0) errors.skills = 'Add at least one skill (comma separated).'
  const years = Number(values.experienceYears)
  if (values.experienceYears === '' || years < 0 || years > 40) errors.experienceYears = 'Experience: 0–40 years.'
  const salary = Number(values.expectedSalary)
  if (!salary || salary < 100 || salary > 20000) errors.expectedSalary = 'Expected salary: 100–20 000 $.'
  if (values.about.length > 500) errors.about = 'Maximum 500 characters.'
  return errors
}
