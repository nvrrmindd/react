import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from './firebase'

/** users/{uid} — basic profile saved on every login. */
export function saveUserProfile(user) {
  return setDoc(
    doc(db, 'users', user.uid),
    { email: user.email, name: user.displayName || '', lastLogin: serverTimestamp() },
    { merge: true }
  )
}
