import { useState } from 'react'
import { Plus, Pencil, Trash2, RefreshCw, Settings } from 'lucide-react'
import { toast } from 'sonner'
import { useVehicles } from '@/hooks/useVehicles'
import { vehiclesApi } from '@/api/vehicles'
import type { VehicleResponse } from '@/types/vehicle'
import { VehicleForm } from '@/components/vehicles/VehicleForm'
import type { VehicleFormData } from '@/components/vehicles/VehicleForm'
import { VehicleStatusBadge } from '@/components/vehicles/VehicleStatusBadge'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { formatCurrency } from '@/lib/utils'
import { VEHICLE_STATUS, STATUS_ID } from '@/types/vehicle'

type Mode = 'list' | 'create' | 'edit'

export function AdminPage() {
  const { vehicles, loading, error, refresh } = useVehicles()
  const [mode, setMode] = useState<Mode>('list')
  const [selected, setSelected] = useState<VehicleResponse | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<VehicleResponse | null>(null)
  const [deleting, setDeleting] = useState(false)

  const handleCreate = async (data: VehicleFormData) => {
    setSaving(true)
    try {
      await vehiclesApi.create(data)
      toast.success('Vehículo creado exitosamente')
      refresh()
      setMode('list')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al crear'
      toast.error(`No se pudo crear el vehículo: ${msg}`)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = async (data: VehicleFormData) => {
    if (!selected) return
    setSaving(true)
    try {
      await vehiclesApi.update(selected.id, data)
      toast.success('Vehículo actualizado')
      refresh()
      setMode('list')
      setSelected(null)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al actualizar'
      toast.error(`No se pudo actualizar: ${msg}`)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await vehiclesApi.remove(deleteTarget.id)
      toast.success(`Vehículo ${deleteTarget.plate} eliminado`)
      refresh()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al eliminar'
      toast.error(`No se pudo eliminar: ${msg}`)
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  const handleStatusToggle = async (v: VehicleResponse) => {
    const newStatusId = v.status === VEHICLE_STATUS.AVAILABLE ? STATUS_ID.NOT_AVAILABLE : STATUS_ID.AVAILABLE
    try {
      await vehiclesApi.updateStatus(v.id, newStatusId)
      toast.success('Estado actualizado')
      refresh()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error'
      toast.error(`Error al cambiar estado: ${msg}`)
    }
  }

  const openEdit = (v: VehicleResponse) => {
    setSelected(v)
    setMode('edit')
  }

  if (mode !== 'list') {
    const isEdit = mode === 'edit' && selected !== null
    const defaults: Partial<VehicleFormData> = isEdit && selected
      ? {
          brand: selected.brand,
          model: selected.model,
          color: selected.color,
          plate: selected.plate,
          active: selected.active,
          dailyPrice: selected.dailyPrice,
          statusId: selected.status === VEHICLE_STATUS.AVAILABLE ? STATUS_ID.AVAILABLE : STATUS_ID.NOT_AVAILABLE,
        }
      : {}

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Settings className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit && selected ? `Editar — ${selected.brand} ${selected.model}` : 'Nuevo vehículo'}
          </h1>
        </div>
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
          <VehicleForm
            defaultValues={defaults}
            onSubmit={isEdit ? handleEdit : handleCreate}
            onCancel={() => { setMode('list'); setSelected(null) }}
            loading={saving}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Settings className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Administración</h1>
            <p className="text-sm text-muted-foreground">Gestión completa de la flota</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={refresh}
            className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm hover:bg-accent transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </button>
          <button
            onClick={() => setMode('create')}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Nuevo vehículo
          </button>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner text="Cargando vehículos..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refresh} />
      ) : (
        <div className="rounded-xl border border-border bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {['ID', 'Marca / Modelo', 'Placa', 'Color', 'Precio/día', 'Estado', 'Acciones'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {vehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">#{v.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{v.brand}</div>
                      <div className="text-xs text-muted-foreground">{v.model}</div>
                    </td>
                    <td className="px-4 py-3 font-mono font-medium">{v.plate}</td>
                    <td className="px-4 py-3 text-muted-foreground">{v.color}</td>
                    <td className="px-4 py-3 font-medium text-primary">{formatCurrency(v.dailyPrice)}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleStatusToggle(v)} title="Cambiar estado">
                        <VehicleStatusBadge
                          status={v.status}
                          className="cursor-pointer hover:opacity-80 transition-opacity"
                        />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(v)}
                          className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                          title="Editar"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(v)}
                          className="rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {vehicles.length === 0 && (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No hay vehículos. Crea el primero.
            </div>
          )}
          <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
            {vehicles.length} vehículo{vehicles.length !== 1 ? 's' : ''} en total · haz clic en el badge para cambiar estado
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="¿Eliminar vehículo?"
        description={`Se eliminará el vehículo ${deleteTarget?.brand} ${deleteTarget?.model} (${deleteTarget?.plate}). Esta acción es irreversible.`}
        confirmLabel="Sí, eliminar"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  )
}
