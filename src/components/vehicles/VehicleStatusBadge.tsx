import { cn } from '@/lib/utils'
import { VEHICLE_STATUS } from '@/types/vehicle'

interface VehicleStatusBadgeProps {
  status: string
  className?: string
}

export function VehicleStatusBadge({ status, className }: VehicleStatusBadgeProps) {
  const isAvailable = status === VEHICLE_STATUS.AVAILABLE

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        isAvailable
          ? 'bg-green-100 text-green-700'
          : 'bg-red-100 text-red-700',
        className
      )}
    >
      {isAvailable ? 'Disponible' : 'No disponible'}
    </span>
  )
}
