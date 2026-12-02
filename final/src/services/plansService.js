/**
 * Transition plans API (third resource — connects Careers and Skill profiles) — Firestore.
 * Path: users/{uid}/plans/{careerId}   (one plan per career)
 *
 * Plan model:
 * {
 *   careerId: number, careerTitle: string, level: string, category: string,
 *   salary: number, aiRisk: string,
 *   profileId: string, profileTitle: string, hoursPerWeek: number,
 *   haveSkills: string[], steps: { skill: string, done: boolean }[],
 *   readiness: number (0–100), weeksLeft: number,
 *   status: 'Not started' | 'In progress' | 'Ready',
 *   createdAt: Timestamp, updatedAt: Timestamp
 * }
 */
import {
  collection, deleteDoc, doc, getDoc, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'
import { buildPlan, toggleStepInPlan } from './planning'

const planDoc = (uid, careerId) => doc(db, 'users', uid, 'plans', String(careerId))

export function subscribePlans(uid, onData, onError) {
  const q = query(collection(db, 'users', uid, 'plans'), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  )
}

/** Business operation: profile + career -> plan with missing skills -> saved. */
export async function createPlan(uid, career, profile) {
  const existing = await getDoc(planDoc(uid, career.id))
  if (existing.exists()) throw new Error('You already have a plan for this career.')
  const plan = {
    careerId: career.id,
    careerTitle: career.title,
    level: career.level,
    category: career.category,
    salary: career.salary,
    aiRisk: career.aiRisk,
    profileId: profile.id,
    profileTitle: profile.title,
    hoursPerWeek: profile.hoursPerWeek,
    ...buildPlan(career, profile),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }
  await setDoc(planDoc(uid, career.id), plan)
  return plan
}

/** Mark a skill as learned / not learned -> readiness, weeks and status are recalculated. */
export function toggleStep(uid, plan, skill) {
  return updateDoc(planDoc(uid, plan.careerId), { ...toggleStepInPlan(plan, skill), updatedAt: serverTimestamp() })
}

export function deletePlan(uid, careerId) {
  return deleteDoc(planDoc(uid, careerId))
}
