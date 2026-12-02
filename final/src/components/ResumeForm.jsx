import { useState } from 'react'
import FormField from './FormField'
import { LEVELS } from '../constants'
import { validateResume } from '../services/validation'

const empty = { title: '', level: 'Junior', skillsText: '', experienceYears: '', expectedSalary: '', about: '' }

function toFormValues(resume) {
  if (!resume) return empty
  return { ...resume, skillsText: resume.skills.join(', ') }
}

export default function ResumeForm({ resume, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(resume))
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
    const found = validateResume(data)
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
      <h2>{resume ? 'Edit resume' : 'New resume'}</h2>
      <FormField label="Title *" name="title" value={values.title} onChange={handleChange} error={errors.title}
        placeholder="e.g. React Frontend Developer" />
      <div className="row">
        <FormField label="Level" name="level" as="select" value={values.level} onChange={handleChange}>
          {LEVELS.map((l) => <option key={l}>{l}</option>)}
        </FormField>
        <FormField label="Experience, years *" name="experienceYears" type="number" min="0" max="40"
          value={values.experienceYears} onChange={handleChange} error={errors.experienceYears} />
        <FormField label="Expected salary, $ *" name="expectedSalary" type="number" min="100"
          value={values.expectedSalary} onChange={handleChange} error={errors.expectedSalary} />
      </div>
      <FormField label="Skills * (comma separated)" name="skillsText" value={values.skillsText}
        onChange={handleChange} error={errors.skills} placeholder="React, TypeScript, CSS" />
      <FormField label="About" name="about" as="textarea" rows="3" value={values.about}
        onChange={handleChange} error={errors.about} />
      {submitError && <p className="field-error">{submitError}</p>}
      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving…' : 'Save resume'}
        </button>
      </div>
    </form>
  )
}
