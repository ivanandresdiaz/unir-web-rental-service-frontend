import { differenceInDays, parseISO } from 'date-fns'
import { CalendarDays, Tag, Calculator } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

interface RentalSummaryProps {
  vehicleModel: string
  vehiclePlate: string
  dailyPrice: number
  startDate: string
  endDate: string
}

export function RentalSummary({
  vehicleModel,
  vehiclePlate,
  dailyPrice,
  startDate,
  endDate,
}: RentalSummaryProps) {
  const days = Math.max(1, differenceInDays(parseISO(endDate), parseISO(startDate)))
  const total = days * dailyPrice

  return (
    <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
      <h4 className="text-sm font-semibold text-gray-800">Resumen del alquiler</h4>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Vehículo</span>
          <span className="font-medium">{vehicleModel} · {vehiclePlate}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1 text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            Periodo
          </span>
          <span className="text-right">
            {formatDate(startDate)} → {formatDate(endDate)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1 text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            Días
          </span>
          <span className="font-medium">{days} día{days !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Tag className="h-3.5 w-3.5" />
            Precio/día
          </span>
          <span>{formatCurrency(dailyPrice)}</span>
        </div>
      </div>

      <div className="flex justify-between items-center border-t border-border pt-3">
        <span className="flex items-center gap-1 font-semibold text-gray-800">
          <Calculator className="h-4 w-4 text-primary" />
          Total estimado
        </span>
        <span className="text-lg font-bold text-primary">{formatCurrency(total)}</span>
      </div>
    </div>
  )
}
