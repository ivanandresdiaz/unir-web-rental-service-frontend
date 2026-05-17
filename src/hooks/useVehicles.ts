import { useState, useEffect, useCallback, useRef } from 'react'
import { vehiclesApi } from '@/api/vehicles'
import type { VehicleResponse, VehicleFilters } from '@/types/vehicle'

/**
 * Maneja el listado de vehículos con filtros y debounce de 300ms.
 * Expone: vehicles, filters, setFilters, loading, error, refresh.
 */
export function useVehicles() {
  const [vehicles, setVehicles] = useState<VehicleResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<VehicleFilters>({})
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fetchVehicles = useCallback((activeFilters: VehicleFilters) => {
    setLoading(true)
    setError(null)
    vehiclesApi
      .getAll(activeFilters)
      .then((data) => {
        setVehicles(data)
        setLoading(false)
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Error al cargar vehículos'
        setError(message)
        setLoading(false)
      })
  }, [])

  // Debounce: espera 300ms tras el último cambio de filtros antes de llamar la API
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      fetchVehicles(filters)
    }, 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [filters, fetchVehicles])

  const refresh = useCallback(() => {
    fetchVehicles(filters)
  }, [filters, fetchVehicles])

  return { vehicles, filters, setFilters, loading, error, refresh }
}
