/**
 * Skill profiles API (secondary entity, full CRUD) — Firestore.
 * Path: users/{uid}/profiles/{profileId}   (only the owner can read/write, see firestore.rules)
 *
 * Skill profile model ("what I can do now"):
 * {
 *   id: string, title: string, currentRole: string,
 *   skills: string[], experienceYears: number,
 *   hoursPerWeek: number (time for learning, 1–60),
 *   about: string, createdAt: Timestamp, updatedAt: Timestamp
 * }
 */
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'

const profilesRef = (uid) => collection(db, 'users', uid, 'profiles')

function toData(values) {
  return {
    title: values.title.trim(),
    currentRole: values.currentRole.trim(),
    skills: values.skills,
    experienceYears: Number(values.experienceYears),
    hoursPerWeek: Number(values.hoursPerWeek),
    about: values.about.trim(),
  }
}

/** READ — live subscription; returns unsubscribe function. */
export function subscribeProfiles(uid, onData, onError) {
  const q = query(profilesRef(uid), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  )
}

/** CREATE */
export function createProfile(uid, values) {
  return addDoc(profilesRef(uid), { ...toData(values), createdAt: serverTimestamp(), updatedAt: serverTimestamp() })
}

/** UPDATE */
export function updateProfile(uid, id, values) {
  return updateDoc(doc(db, 'users', uid, 'profiles', id), { ...toData(values), updatedAt: serverTimestamp() })
}

/** DELETE */
export function deleteProfile(uid, id) {
  return deleteDoc(doc(db, 'users', uid, 'profiles', id))
}
