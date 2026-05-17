import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save, X } from 'lucide-react'

const schema = z.object({
  brand: z.string().min(2, 'Mínimo 2 caracteres'),
  model: z.string().min(1, 'Requerido'),
  color: z.string().min(2, 'Mínimo 2 caracteres'),
  plate: z
    .string()
    .regex(/^[A-Z]{3}[0-9]{2,3}[A-Z0-9]?$/, 'Formato inválido (ej: ABC123)'),
  active: z.boolean(),
  dailyPrice: z.coerce.number().positive('Debe ser mayor a 0'),
  statusId: z.coerce.number().refine((v) => v === 1 || v === 2, 'Estado inválido'),
})

export type VehicleFormData = z.infer<typeof schema>

interface VehicleFormProps {
  defaultValues?: Partial<VehicleFormData>
  onSubmit: (data: VehicleFormData) => Promise<void>
  onCancel: () => void
  loading?: boolean
}

export function VehicleForm({ defaultValues, onSubmit, onCancel, loading }: VehicleFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VehicleFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      active: true,
      statusId: 1,
      dailyPrice: 0,
      ...defaultValues,
    },
  })

  const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  )

  const inputCls =
    'w-full rounded-md border border-input bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring disabled:opacity-50'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Marca" error={errors.brand?.message}>
          <input {...register('brand')} placeholder="Toyota" className={inputCls} />
        </Field>
        <Field label="Modelo" error={errors.model?.message}>
          <input {...register('model')} placeholder="Corolla 2024" className={inputCls} />
        </Field>
        <Field label="Color" error={errors.color?.message}>
          <input {...register('color')} placeholder="Blanco" className={inputCls} />
        </Field>
        <Field label="Placa" error={errors.plate?.message}>
          <input
            {...register('plate')}
            placeholder="ABC123"
            className={inputCls}
            style={{ textTransform: 'uppercase' }}
            onInput={(e) => {
              const el = e.currentTarget
              el.value = el.value.toUpperCase()
            }}
          />
        </Field>
        <Field label="Precio por día (COP)" error={errors.dailyPrice?.message}>
          <input
            {...register('dailyPrice')}
            type="number"
            min="0"
            step="1000"
            placeholder="150000"
            className={inputCls}
          />
        </Field>
        <Field label="Estado" error={errors.statusId?.message}>
          <select {...register('statusId')} className={inputCls}>
            <option value={1}>Disponible</option>
            <option value={2}>No disponible</option>
          </select>
        </Field>
      </div>

      <Field label="" error={errors.active?.message}>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register('active')} className="h-4 w-4 rounded border-gray-300 text-primary" />
          <span className="text-sm text-gray-700">Vehículo activo</span>
        </label>
      </Field>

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
          <Save className="h-4 w-4" />
          {loading ? 'Guardando...' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}
