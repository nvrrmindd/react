import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  applyToJob, deleteApplication, subscribeApplications, withdrawApplication,
} from '../services/applicationsService'

/** Business hook: apply with a resume, list results, withdraw, delete, summary numbers. */
export default function useApplications() {
  const { user } = useAuth()
  const uid = user?.uid
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(Boolean(uid))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!uid) {
      setApplications([])
      setLoading(false)
      return
    }
    setLoading(true)
    return subscribeApplications(
      uid,
      (list) => {
        setApplications(list)
        setLoading(false)
        setError('')
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
  }, [uid])

  const apply = useCallback((job, resume) => applyToJob(uid, job, resume), [uid])
  const withdraw = useCallback((jobId) => withdrawApplication(uid, jobId), [uid])
  const remove = useCallback((jobId) => deleteApplication(uid, jobId), [uid])

  const getApplication = useCallback(
    (jobId) => applications.find((a) => a.jobId === jobId),
    [applications]
  )

  const summary = useMemo(() => {
    const active = applications.filter((a) => a.status !== 'Withdrawn')
    const avgScore = active.length ? Math.round(active.reduce((s, a) => s + a.score, 0) / active.length) : 0
    const interviews = active.filter((a) => a.status === 'Interview').length
    return { total: applications.length, active: active.length, interviews, avgScore }
  }, [applications])

  return { applications, loading, error, apply, withdraw, remove, getApplication, summary }
}
