import { useEffect, useState } from 'react'

// Ejecuta fetcher(signal) cada vez que cambian las dependencias.
// Devuelve { data, loading, error } y cancela peticiones obsoletas.
export function useFetch(fetcher, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()
    setState((s) => ({ ...s, loading: true, error: null }))
    fetcher(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setState({ data: null, loading: false, error: err.message || 'Error de red' })
      })
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
