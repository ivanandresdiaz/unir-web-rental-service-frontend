import { cn } from '@/lib/utils'
import { RENTAL_STATUS } from '@/types/rental'

interface RentalStatusBadgeProps {
  status: string
  className?: string
}

const labels: Record<string, string> = {
  [RENTAL_STATUS.ACTIVE]: 'Activo',
  [RENTAL_STATUS.CANCELLED]: 'Cancelado',
  [RENTAL_STATUS.COMPLETED]: 'Completado',
}

export function RentalStatusBadge({ status, className }: RentalStatusBadgeProps) {
  const colorMap: Record<string, string> = {
    [RENTAL_STATUS.ACTIVE]: 'bg-blue-100 text-blue-700',
    [RENTAL_STATUS.CANCELLED]: 'bg-red-100 text-red-700',
    [RENTAL_STATUS.COMPLETED]: 'bg-green-100 text-green-700',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        colorMap[status] ?? 'bg-gray-100 text-gray-700',
        className
      )}
    >
      {labels[status] ?? status}
    </span>
  )
}
