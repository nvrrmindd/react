import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { createResume, deleteResume, subscribeResumes, updateResume } from '../services/resumesService'

/** CRUD for the current user's resumes with loading / error state. */
export default function useResumes() {
  const { user } = useAuth()
  const uid = user?.uid
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!uid) {
      setResumes([])
      setLoading(false)
      return
    }
    setLoading(true)
    return subscribeResumes(
      uid,
      (list) => {
        setResumes(list)
        setLoading(false)
        setError('')
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
  }, [uid])

  const create = useCallback((values) => createResume(uid, values), [uid])
  const update = useCallback((id, values) => updateResume(uid, id, values), [uid])
  const remove = useCallback((id) => deleteResume(uid, id), [uid])

  return { resumes, loading, error, create, update, remove }
}
