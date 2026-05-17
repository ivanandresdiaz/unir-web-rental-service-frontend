import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CalendarDays, User, X, Send } from 'lucide-react'
import { RentalSummary } from './RentalSummary'
import { toLocalDateTimeString } from '@/lib/utils'

const schema = z
  .object({
    customerId: z.coerce.number().int().positive('Debe ser un ID válido'),
    startDate: z.string().min(1, 'Selecciona fecha de inicio'),
    endDate: z.string().min(1, 'Selecciona fecha de fin'),
  })
  .refine(
    (d) => new Date(d.endDate) > new Date(d.startDate),
    { message: 'La fecha de fin debe ser posterior a la de inicio', path: ['endDate'] }
  )

export type RentalFormData = z.infer<typeof schema>

interface RentalFormProps {
  vehicleId: number
  vehicleModel: string
  vehiclePlate: string
  dailyPrice: number
  onSubmit: (data: RentalFormData & { vehicleId: number }) => Promise<void>
  onCancel: () => void
  loading?: boolean
}

export function RentalForm({
  vehicleId,
  vehicleModel,
  vehiclePlate,
  dailyPrice,
  onSubmit,
  onCancel,
  loading,
}: RentalFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<RentalFormData>({
    resolver: zodResolver(schema),
    defaultValues: { customerId: 1 },
  })

  const startDate = watch('startDate')
  const endDate = watch('endDate')

  const handleFormSubmit = (data: RentalFormData) => {
    return onSubmit({ ...data, vehicleId })
  }

  const inputCls =
    'w-full rounded-md border border-input bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring'

  const nowLocal = toLocalDateTimeString(new Date())

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {/* ID Cliente */}
      <div>
        <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-1">
          <User className="h-4 w-4" />
          ID Cliente
        </label>
        <Controller
          name="customerId"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="number"
              min="1"
              className={inputCls}
              placeholder="1"
            />
          )}
        />
        {errors.customerId && (
          <p className="mt-1 text-xs text-destructive">{errors.customerId.message}</p>
        )}
        <p className="mt-0.5 text-xs text-muted-foreground">
          Cliente seed por defecto: ID 1 (Juan Pérez)
        </p>
      </div>

      {/* Fechas */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-1">
            <CalendarDays className="h-4 w-4" />
            Fecha inicio
          </label>
          <input
            {...register('startDate')}
            type="datetime-local"
            min={nowLocal}
            className={inputCls}
          />
          {errors.startDate && (
            <p className="mt-1 text-xs text-destructive">{errors.startDate.message}</p>
          )}
        </div>
        <div>
          <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-1">
            <CalendarDays className="h-4 w-4" />
            Fecha fin
          </label>
          <input
            {...register('endDate')}
            type="datetime-local"
            min={startDate || nowLocal}
            className={inputCls}
          />
          {errors.endDate && (
            <p className="mt-1 text-xs text-destructive">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      {/* Resumen dinámico */}
      {startDate && endDate && new Date(endDate) > new Date(startDate) && (
        <RentalSummary
          vehicleModel={vehicleModel}
          vehiclePlate={vehiclePlate}
          dailyPrice={dailyPrice}
          startDate={startDate}
          endDate={endDate}
        />
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent transition-colors"
        >
          <X className="h-4 w-4" />
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          {loading ? 'Procesando...' : 'Confirmar alquiler'}
        </button>
      </div>
    </form>
  )
}
