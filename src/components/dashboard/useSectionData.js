import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Small data-fetching helper for the dashboard sections.
 * Keeps loading / error / data state and ignores stale responses.
 */
export function useSectionData(fetcher, deps, enabled = true) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(enabled)
  const [error, setError] = useState('')
  const [tick, setTick] = useState(0)
  const requestIdRef = useRef(0)
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const reload = useCallback(() => setTick((value) => value + 1), [])

  useEffect(() => {
    if (!enabled) {
      setLoading(false)
      return undefined
    }
    const requestId = ++requestIdRef.current
    setLoading(true)
    setError('')

    Promise.resolve()
      .then(() => fetcherRef.current())
      .then((result) => {
        if (requestId !== requestIdRef.current) return
        setData(result)
      })
      .catch((err) => {
        if (requestId !== requestIdRef.current) return
        setError(err?.message || 'خطا در دریافت اطلاعات')
      })
      .finally(() => {
        if (requestId === requestIdRef.current) setLoading(false)
      })

    return () => {
      requestIdRef.current += 1
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, tick, ...deps])

  const isLoading = enabled && (loading || (!data && !error))
  return { data, loading: isLoading, error, reload }
}
