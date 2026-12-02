import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import {
  addFavorite, guestFavorites, mergeGuestFavorites, removeFavorite,
  subscribeFavorites, toFavorite, updateFavoriteNote,
} from '../services/favoritesService'

/**
 * Shared personalized state: saved careers.
 * Global because the Save button on cards, the details page, navbar counter
 * and favorites page all need the same list.
 */
const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const { user } = useAuth()
  const uid = user?.uid
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setError('')
    if (!uid) {
      setFavorites(guestFavorites.getAll())
      setLoading(false)
      return
    }
    setLoading(true)
    mergeGuestFavorites(uid).catch(() => {})
    const unsubscribe = subscribeFavorites(
      uid,
      (list) => {
        setFavorites(list)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [uid])

  const isFavorite = useCallback((careerId) => favorites.some((f) => f.careerId === careerId), [favorites])

  const toggleFavorite = useCallback(
    async (career) => {
      const exists = favorites.some((f) => f.careerId === career.id)
      if (!uid) {
        const next = exists ? favorites.filter((f) => f.careerId !== career.id) : [toFavorite(career), ...favorites]
        guestFavorites.save(next)
        setFavorites(next)
        return
      }
      if (exists) await removeFavorite(uid, career.id)
      else await addFavorite(uid, toFavorite(career))
    },
    [favorites, uid]
  )

  const remove = useCallback(
    async (careerId) => {
      if (!uid) {
        const next = favorites.filter((f) => f.careerId !== careerId)
        guestFavorites.save(next)
        setFavorites(next)
      } else await removeFavorite(uid, careerId)
    },
    [favorites, uid]
  )

  const saveNote = useCallback(
    async (careerId, note) => {
      if (!uid) {
        const next = favorites.map((f) => (f.careerId === careerId ? { ...f, note } : f))
        guestFavorites.save(next)
        setFavorites(next)
      } else await updateFavoriteNote(uid, careerId, note)
    },
    [favorites, uid]
  )

  const value = useMemo(
    () => ({ favorites, loading, error, isGuest: !uid, isFavorite, toggleFavorite, remove, saveNote }),
    [favorites, loading, error, uid, isFavorite, toggleFavorite, remove, saveNote]
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavoritesContext() {
  return useContext(FavoritesContext)
}
