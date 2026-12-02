import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword,
  signInWithPopup, signOut, updateProfile,
} from 'firebase/auth'
import { auth, googleProvider } from '../services/firebase'
import { saveUserProfile } from '../services/usersService'

const AuthContext = createContext(null)

const errorMessages = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/user-not-found': 'Wrong email or password.',
  'auth/invalid-email': 'This email address is not valid.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password is too weak.',
  'auth/too-many-requests': 'Too many attempts. Try again later.',
  'auth/network-request-failed': 'No internet connection.',
  'auth/popup-closed-by-user': 'The Google sign-in window was closed.',
}

export function getAuthErrorMessage(error) {
  return errorMessages[error.code] || 'Something went wrong. Please try again.'
}

function remember(user) {
  // not awaited: profile write must not block login (it is also queued offline)
  saveUserProfile(user).catch((e) => console.error('Profile not saved', e))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // true until Firebase restores the session

  useEffect(() => {
    // Firebase keeps the session in IndexedDB -> user stays logged in after reload
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const signup = useCallback(async (name, email, password) => {
    const { user: created } = await createUserWithEmailAndPassword(auth, email, password)
    if (name) await updateProfile(created, { displayName: name })
    setUser({ ...created, displayName: name }) // show the name immediately
    remember(created)
  }, [])

  const login = useCallback(async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password)
    remember(result.user)
  }, [])

  const loginWithGoogle = useCallback(async () => {
    const result = await signInWithPopup(auth, googleProvider)
    remember(result.user)
  }, [])

  const logout = useCallback(() => signOut(auth), [])

  const value = useMemo(
    () => ({ user, loading, signup, login, loginWithGoogle, logout }),
    [user, loading, signup, login, loginWithGoogle, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
