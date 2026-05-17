import { cn } from '@/lib/utils'

interface AvailabilityIndicatorProps {
  available: boolean | null
  className?: string
  showLabel?: boolean
}

export function AvailabilityIndicator({ available, className, showLabel = true }: AvailabilityIndicatorProps) {
  if (available === null) return null

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <span
        className={cn(
          'relative flex h-2.5 w-2.5 rounded-full',
          available ? 'bg-green-500' : 'bg-red-500'
        )}
      >
        {available && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        )}
      </span>
      {showLabel && (
        <span className={cn('text-xs font-medium', available ? 'text-green-700' : 'text-red-600')}>
          {available ? 'Disponible ahora' : 'No disponible'}
        </span>
      )}
    </div>
  )
}
