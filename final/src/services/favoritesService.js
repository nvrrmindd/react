/**
 * Favorites (saved jobs) — personalized data.
 *  - Guest:        localStorage key 'guest-favorites' (temporary, this browser only)
 *  - Logged in:    Firestore users/{uid}/favorites/{jobId} (persistent, private)
 * On login guest favorites are moved into the account.
 *
 * Favorite model: { jobId, title, company, salary, note, savedAt }
 */
import { collection, deleteDoc, doc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore'
import { db } from './firebase'
import { readJSON, removeKey, writeJSON } from './storage'

const GUEST_KEY = 'guest-favorites'

export function toFavorite(job) {
  return {
    jobId: job.id,
    title: job.title,
    company: job.company,
    salary: job.salary,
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
const favDoc = (uid, jobId) => doc(db, 'users', uid, 'favorites', String(jobId))

export function subscribeFavorites(uid, onData, onError) {
  return onSnapshot(
    collection(db, 'users', uid, 'favorites'),
    (snap) => onData(snap.docs.map((d) => d.data()).sort((a, b) => b.savedAt.localeCompare(a.savedAt))),
    onError
  )
}

export const addFavorite = (uid, fav) => setDoc(favDoc(uid, fav.jobId), fav)
export const removeFavorite = (uid, jobId) => deleteDoc(favDoc(uid, jobId))
export const updateFavoriteNote = (uid, jobId, note) => updateDoc(favDoc(uid, jobId), { note })

/** Move guest favorites into the account after login. */
export async function mergeGuestFavorites(uid) {
  const list = guestFavorites.getAll()
  if (list.length === 0) return
  await Promise.all(list.map((fav) => addFavorite(uid, fav)))
  guestFavorites.clear()
}
