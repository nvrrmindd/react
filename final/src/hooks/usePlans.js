import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { createPlan, deletePlan, subscribePlans, toggleStep } from '../services/plansService'

/** Business hook: create transition plans, tick learned skills, delete, summary numbers. */
export default function usePlans() {
  const { user } = useAuth()
  const uid = user?.uid
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(Boolean(uid))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!uid) {
      setPlans([])
      setLoading(false)
      return
    }
    setLoading(true)
    return subscribePlans(
      uid,
      (list) => {
        setPlans(list)
        setLoading(false)
        setError('')
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
  }, [uid])

  const create = useCallback((career, profile) => createPlan(uid, career, profile), [uid])
  const toggle = useCallback((plan, skill) => toggleStep(uid, plan, skill), [uid])
  const remove = useCallback((careerId) => deletePlan(uid, careerId), [uid])

  const getPlan = useCallback((careerId) => plans.find((p) => p.careerId === careerId), [plans])

  const summary = useMemo(() => {
    const avgReadiness = plans.length ? Math.round(plans.reduce((s, p) => s + p.readiness, 0) / plans.length) : 0
    const ready = plans.filter((p) => p.status === 'Ready').length
    const skillsLearned = plans.reduce((s, p) => s + p.steps.filter((x) => x.done).length, 0)
    return { total: plans.length, ready, avgReadiness, skillsLearned }
  }, [plans])

  return { plans, loading, error, create, toggle, remove, getPlan, summary }
}
