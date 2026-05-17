import { useEffect, useState } from 'react'
import { vehiclesApi } from '@/api/vehicles'
import type { VehicleResponse } from '@/types/vehicle'

/**
 * Detalle de un vehículo por id junto con su disponibilidad en tiempo real.
 * Consulta /vehicle/{id} y /vehicle/{id}/availability en paralelo.
 */
export function useVehicle(id: number | null) {
  const [vehicle, setVehicle] = useState<VehicleResponse | null>(null)
  const [available, setAvailable] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id === null) return
    setLoading(true)
    setError(null)
    Promise.all([vehiclesApi.getById(id), vehiclesApi.checkAvailability(id)])
      .then(([vehicleData, availabilityData]) => {
        setVehicle(vehicleData)
        setAvailable(availabilityData)
        setLoading(false)
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Error al cargar el vehículo'
        setError(message)
        setLoading(false)
      })
  }, [id])

  return { vehicle, available, loading, error }
}
