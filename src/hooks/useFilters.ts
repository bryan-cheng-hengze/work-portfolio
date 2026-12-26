import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

// Keep filters shareable without creating a history entry for every keystroke.
export function useFilters() {
  const [params, setParams] = useSearchParams()

  function updateFilters(values: Record<string, string>, { viewTransition = false } = {}) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(values)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true, preventScrollReset: true, flushSync: true, viewTransition })
  }

  // A built page keeps its fields inert until they work.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('main [inert]').forEach(field => { field.inert = false })
  }, [])

  return { params, updateFilters }
}
