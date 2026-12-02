import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { createProfile, deleteProfile, subscribeProfiles, updateProfile } from '../services/profilesService'

/** CRUD for the current user's skill profiles with loading / error state. */
export default function useSkillProfiles() {
  const { user } = useAuth()
  const uid = user?.uid
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!uid) {
      setProfiles([])
      setLoading(false)
      return
    }
    setLoading(true)
    return subscribeProfiles(
      uid,
      (list) => {
        setProfiles(list)
        setLoading(false)
        setError('')
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
  }, [uid])

  const create = useCallback((values) => createProfile(uid, values), [uid])
  const update = useCallback((id, values) => updateProfile(uid, id, values), [uid])
  const remove = useCallback((id) => deleteProfile(uid, id), [uid])

  return { profiles, loading, error, create, update, remove }
}
