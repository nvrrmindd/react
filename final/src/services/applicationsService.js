/**
 * Applications API (third resource — connects Jobs and Resumes) — Firestore.
 * Path: users/{uid}/applications/{jobId}   (one application per job)
 *
 * Application model:
 * {
 *   jobId: number, jobTitle: string, company: string, salary: number,
 *   resumeId: string, resumeTitle: string,
 *   score: number (0–100), status: 'Interview' | 'Under review' | 'Rejected' | 'Withdrawn',
 *   matchedSkills: string[], missingSkills: string[],
 *   createdAt: Timestamp, updatedAt: Timestamp
 * }
 */
import {
  collection, deleteDoc, doc, getDoc, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'
import { calculateMatch } from './matching'

const appDoc = (uid, jobId) => doc(db, 'users', uid, 'applications', String(jobId))

export function subscribeApplications(uid, onData, onError) {
  const q = query(collection(db, 'users', uid, 'applications'), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  )
}

/** Business operation: apply with a resume -> calculate match -> save result. */
export async function applyToJob(uid, job, resume) {
  const existing = await getDoc(appDoc(uid, job.id))
  if (existing.exists() && existing.data().status !== 'Withdrawn') {
    throw new Error('You have already applied to this job.')
  }
  const match = calculateMatch(job, resume)
  const application = {
    jobId: job.id,
    jobTitle: job.title,
    company: job.company,
    salary: job.salary,
    resumeId: resume.id,
    resumeTitle: resume.title,
    score: match.score,
    status: match.status,
    matchedSkills: match.matchedSkills,
    missingSkills: match.missingSkills,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }
  await setDoc(appDoc(uid, job.id), application)
  return application
}

export function withdrawApplication(uid, jobId) {
  return updateDoc(appDoc(uid, jobId), { status: 'Withdrawn', updatedAt: serverTimestamp() })
}

export function deleteApplication(uid, jobId) {
  return deleteDoc(appDoc(uid, jobId))
}
