/**
 * Resumes API (secondary entity, full CRUD) — Firestore.
 * Path: users/{uid}/resumes/{resumeId}   (only the owner can read/write, see firestore.rules)
 *
 * Resume model:
 * {
 *   id: string, title: string, level: 'Junior' | 'Middle' | 'Senior',
 *   skills: string[], experienceYears: number, expectedSalary: number,
 *   about: string, createdAt: Timestamp, updatedAt: Timestamp
 * }
 */
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'

const resumesRef = (uid) => collection(db, 'users', uid, 'resumes')

function toData(values) {
  return {
    title: values.title.trim(),
    level: values.level,
    skills: values.skills,
    experienceYears: Number(values.experienceYears),
    expectedSalary: Number(values.expectedSalary),
    about: values.about.trim(),
  }
}

/** READ — live subscription; returns unsubscribe function. */
export function subscribeResumes(uid, onData, onError) {
  const q = query(resumesRef(uid), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  )
}

/** CREATE */
export function createResume(uid, values) {
  return addDoc(resumesRef(uid), { ...toData(values), createdAt: serverTimestamp(), updatedAt: serverTimestamp() })
}

/** UPDATE */
export function updateResume(uid, id, values) {
  return updateDoc(doc(db, 'users', uid, 'resumes', id), { ...toData(values), updatedAt: serverTimestamp() })
}

/** DELETE */
export function deleteResume(uid, id) {
  return deleteDoc(doc(db, 'users', uid, 'resumes', id))
}
