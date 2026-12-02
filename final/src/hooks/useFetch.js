import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Generic data-fetching hook: { data, loading, error, refetch }.
 *
 * fetcher(signal) must return a Promise.
 * key — string that describes the request. The effect re-runs ONLY when key changes,
 *       so the same search values never send a duplicate request.
 *
 * Stale responses: every run creates an AbortController; the cleanup aborts it and
 * sets `ignore = true`, so an old slow response can never overwrite a newer one.
 */
export default function useFetch(fetcher, key, { enabled = true } = {}) {
  const [state, setState] = useState({ data: null, loading: enabled, error: null })
  const [reloadCount, setReloadCount] = useState(0)
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  useEffect(() => {
    if (!enabled) return
    let ignore = false
    const controller = new AbortController()

    setState((prev) => ({ ...prev, loading: true, error: null }))
    fetcherRef
      .current(controller.signal)
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: null })
      })
      .catch((error) => {
        if (ignore || error.name === 'AbortError') return
        setState({ data: null, loading: false, error })
      })

    return () => {
      ignore = true
      controller.abort()
    }
  }, [key, enabled, reloadCount])

  const refetch = useCallback(() => setReloadCount((c) => c + 1), [])

  return { ...state, refetch }
}
