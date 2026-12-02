import { useState } from 'react'
import FormField from './FormField'
import { validateProfile } from '../services/validation'

const empty = { title: '', currentRole: '', skillsText: '', experienceYears: '', hoursPerWeek: '', about: '' }

function toFormValues(profile) {
  if (!profile) return empty
  return { ...profile, skillsText: profile.skills.join(', ') }
}

export default function SkillProfileForm({ profile, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(profile))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name === 'skillsText' ? 'skills' : name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const data = {
      ...values,
      skills: values.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
    }
    const found = validateProfile(data)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSaving(true)
    setSubmitError('')
    try {
      await onSubmit(data)
    } catch (err) {
      setSubmitError(err.message)
      setSaving(false)
    }
  }

  return (
    <form className="form panel" onSubmit={handleSubmit} noValidate>
      <h2>{profile ? 'Edit skill profile' : 'New skill profile'}</h2>
      <FormField label="Profile name *" name="title" value={values.title} onChange={handleChange} error={errors.title}
        placeholder="e.g. Me in 2026" />
      <FormField label="Current job" name="currentRole" value={values.currentRole} onChange={handleChange}
        placeholder="e.g. Accountant" />
      <div className="row">
        <FormField label="Experience, years *" name="experienceYears" type="number" min="0" max="50"
          value={values.experienceYears} onChange={handleChange} error={errors.experienceYears} />
        <FormField label="Study time, hours/week *" name="hoursPerWeek" type="number" min="1" max="60"
          value={values.hoursPerWeek} onChange={handleChange} error={errors.hoursPerWeek} />
      </div>
      <FormField label="Skills you have * (comma separated)" name="skillsText" value={values.skillsText}
        onChange={handleChange} error={errors.skills} placeholder="Excel, Accounting, Communication" />
      <FormField label="Notes" name="about" as="textarea" rows="3" value={values.about}
        onChange={handleChange} error={errors.about} />
      {submitError && <p className="field-error">{submitError}</p>}
      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving…' : 'Save profile'}
        </button>
      </div>
    </form>
  )
}
