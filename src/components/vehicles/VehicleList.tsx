import type { VehicleResponse } from '@/types/vehicle'
import { VehicleCard } from './VehicleCard'
import { EmptyState } from '@/components/common/EmptyState'

interface VehicleListProps {
  vehicles: VehicleResponse[]
}

export function VehicleList({ vehicles }: VehicleListProps) {
  if (vehicles.length === 0) {
    return (
      <EmptyState
        title="No hay vehículos"
        description="No se encontraron vehículos con los filtros aplicados."
      />
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map((v) => (
        <VehicleCard key={v.id} vehicle={v} />
      ))}
    </div>
  )
}
