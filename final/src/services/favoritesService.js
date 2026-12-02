/**
 * Favorites (saved careers) — personalized data.
 *  - Guest:        localStorage key 'guest-favorite-careers' (temporary, this browser only)
 *  - Logged in:    Firestore users/{uid}/favorites/{careerId} (persistent, private)
 * On login guest favorites are moved into the account.
 *
 * Favorite model: { careerId, title, level, category, salary, note, savedAt }
 */
import { collection, deleteDoc, doc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore'
import { db } from './firebase'
import { readJSON, removeKey, writeJSON } from './storage'

const GUEST_KEY = 'guest-favorite-careers'

export function toFavorite(career) {
  return {
    careerId: career.id,
    title: career.title,
    level: career.level,
    category: career.category,
    salary: career.salary,
    note: '',
    savedAt: new Date().toISOString(),
  }
}

// ---- guest (localStorage) ----
export const guestFavorites = {
  getAll: () => readJSON(GUEST_KEY, []),
  save: (list) => writeJSON(GUEST_KEY, list),
  clear: () => removeKey(GUEST_KEY),
}

// ---- user (Firestore) ----
const favDoc = (uid, careerId) => doc(db, 'users', uid, 'favorites', String(careerId))

export function subscribeFavorites(uid, onData, onError) {
  return onSnapshot(
    collection(db, 'users', uid, 'favorites'),
    (snap) => onData(snap.docs.map((d) => d.data()).sort((a, b) => b.savedAt.localeCompare(a.savedAt))),
    onError
  )
}

export const addFavorite = (uid, fav) => setDoc(favDoc(uid, fav.careerId), fav)
export const removeFavorite = (uid, careerId) => deleteDoc(favDoc(uid, careerId))
export const updateFavoriteNote = (uid, careerId, note) => updateDoc(favDoc(uid, careerId), { note })

/** Move guest favorites into the account after login. */
export async function mergeGuestFavorites(uid) {
  const list = guestFavorites.getAll()
  if (list.length === 0) return
  await Promise.all(list.map((fav) => addFavorite(uid, fav)))
  guestFavorites.clear()
}
