import { useCallback, useEffect, useRef, useState } from 'react'

export function useAsync(fn, { immediate = true } = {}) {
  const [state, setState] = useState({ data: null, error: null, loading: immediate })
  const mounted = useRef(true)

  useEffect(
    () => () => {
      mounted.current = false
    },
    []
  )

  const run = useCallback(
    async (...args) => {
      setState((s) => ({ ...s, loading: true, error: null }))
      try {
        const data = await fn(...args)
        if (mounted.current) setState({ data, error: null, loading: false })
        return data
      } catch (error) {
        if (mounted.current) setState({ data: null, error, loading: false })
        throw error
      }
    },
    [fn]
  )

  useEffect(() => {
    if (immediate) run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { ...state, run }
}
