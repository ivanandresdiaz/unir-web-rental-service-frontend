import { Car, Tag, Palette, Hash } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { VehicleResponse } from '@/types/vehicle'
import { VehicleStatusBadge } from './VehicleStatusBadge'
import { formatCurrency } from '@/lib/utils'

interface VehicleCardProps {
  vehicle: VehicleResponse
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Link
      to={`/vehiculos/${vehicle.id}`}
      className="group block rounded-xl border border-border bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Header colorido */}
      <div className="rounded-t-xl bg-gradient-to-br from-primary/10 to-primary/5 p-6 flex items-center justify-center">
        <Car className="h-16 w-16 text-primary/60 group-hover:text-primary transition-colors" />
      </div>

      {/* Contenido */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-gray-900 leading-tight">
              {vehicle.brand}
            </h3>
            <p className="text-sm text-muted-foreground">{vehicle.model}</p>
          </div>
          <VehicleStatusBadge status={vehicle.status} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Hash className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="font-mono font-medium text-gray-700">{vehicle.plate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Palette className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{vehicle.color}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div className="flex items-center gap-1 text-primary">
            <Tag className="h-4 w-4" />
            <span className="font-bold text-base">{formatCurrency(vehicle.dailyPrice)}</span>
          </div>
          <span className="text-xs text-muted-foreground">/día</span>
        </div>
      </div>
    </Link>
  )
}
