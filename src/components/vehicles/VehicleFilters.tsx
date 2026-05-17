import { Search, X } from 'lucide-react'
import type { VehicleFilters } from '@/types/vehicle'

interface VehicleFiltersProps {
  filters: VehicleFilters
  onChange: (filters: VehicleFilters) => void
}

export function VehicleFilters({ filters, onChange }: VehicleFiltersProps) {
  const hasActiveFilters = Object.values(filters).some(Boolean)

  const clear = () => onChange({})

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <div className="flex-1 min-w-[140px]">
        <label className="block text-xs font-medium text-muted-foreground mb-1">Marca</label>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Toyota, Renault..."
            value={filters.brand ?? ''}
            onChange={(e) => onChange({ ...filters, brand: e.target.value || undefined })}
            className="w-full rounded-md border border-input bg-white pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/60"
          />
        </div>
      </div>

      <div className="flex-1 min-w-[140px]">
        <label className="block text-xs font-medium text-muted-foreground mb-1">Modelo</label>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Corolla, Sandero..."
            value={filters.model ?? ''}
            onChange={(e) => onChange({ ...filters, model: e.target.value || undefined })}
            className="w-full rounded-md border border-input bg-white pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/60"
          />
        </div>
      </div>

      <div className="min-w-[160px]">
        <label className="block text-xs font-medium text-muted-foreground mb-1">Estado</label>
        <select
          value={filters.statusCode ?? ''}
          onChange={(e) => onChange({ ...filters, statusCode: e.target.value || undefined })}
          className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Todos</option>
          <option value="AVA">Disponible</option>
          <option value="NAV">No disponible</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clear}
          className="flex items-center gap-1 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground hover:bg-accent transition-colors"
        >
          <X className="h-4 w-4" />
          Limpiar
        </button>
      )}
    </div>
  )
}
