import { Car } from 'lucide-react'
import { useVehicles } from '@/hooks/useVehicles'
import { VehicleList } from '@/components/vehicles/VehicleList'
import { VehicleFilters } from '@/components/vehicles/VehicleFilters'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { ErrorMessage } from '@/components/common/ErrorMessage'

export function VehiclesPage() {
  const { vehicles, filters, setFilters, loading, error, refresh } = useVehicles()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Car className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehículos</h1>
          <p className="text-sm text-muted-foreground">
            {loading ? 'Cargando...' : `${vehicles.length} vehículo${vehicles.length !== 1 ? 's' : ''} encontrado${vehicles.length !== 1 ? 's' : ''}`}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="rounded-lg border border-border bg-white p-4">
        <VehicleFilters filters={filters} onChange={setFilters} />
      </div>

      {/* Lista */}
      {loading ? (
        <LoadingSpinner text="Cargando vehículos..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refresh} />
      ) : (
        <VehicleList vehicles={vehicles} />
      )}
    </div>
  )
}
