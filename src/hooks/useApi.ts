import { useState, useEffect, useCallback, useRef } from 'react'

interface ApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

/**
 * Hook genérico que encapsula el patrón loading/error/data/refetch
 * para cualquier llamada asíncrona.
 * Uso: const { data, loading, error, refetch } = useApi(() => vehiclesApi.getById(id), [id])
 */
export function useApi<T>(
  fn: () => Promise<T>,
  deps: unknown[] = []
): ApiState<T> & { refetch: () => void } {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: true,
    error: null,
  })

  // Guardar fn en ref para no re-disparar el efecto si la función cambia identidad
  const fnRef = useRef(fn)
  fnRef.current = fn

  const execute = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: null }))
    fnRef.current()
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Error desconocido'
        setState({ data: null, loading: false, error: message })
      })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    execute()
  }, [execute])

  return { ...state, refetch: execute }
}
