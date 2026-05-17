import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, ClipboardList, Ban, Car, Calendar, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import { rentalsApi } from '@/api/rentals'
import type { RentalResponse } from '@/types/rental'
import { RENTAL_STATUS } from '@/types/rental'
import { RentalStatusBadge } from '@/components/rentals/RentalStatusBadge'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { formatCurrency, formatDate } from '@/lib/utils'

export function RentalsPage() {
  const [searchParams] = useSearchParams()
  const [rentalId, setRentalId] = useState(searchParams.get('id') ?? '')
  const [rental, setRental] = useState<RentalResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [cancelLoading, setCancelLoading] = useState(false)

  // Auto-buscar si viene ?id= en la URL
  useEffect(() => {
    const id = searchParams.get('id')
    if (id) {
      setRentalId(id)
      fetchRental(parseInt(id))
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchRental = async (id: number) => {
    if (!id || isNaN(id)) return
    setLoading(true)
    setError(null)
    try {
      const data = await rentalsApi.getById(id)
      setRental(data)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Alquiler no encontrado'
      setError(msg)
      setRental(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const id = parseInt(rentalId)
    fetchRental(id)
  }

  const handleCancel = async () => {
    if (!rental) return
    setCancelLoading(true)
    try {
      const updated = await rentalsApi.cancel(rental.id)
      setRental(updated)
      toast.success('Alquiler cancelado exitosamente')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo cancelar'
      toast.error(`Error: ${msg}`)
    } finally {
      setCancelLoading(false)
      setCancelOpen(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <ClipboardList className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Consultar Alquiler</h1>
          <p className="text-sm text-muted-foreground">Ingresa el ID de tu alquiler</p>
        </div>
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="number"
          min="1"
          value={rentalId}
          onChange={(e) => setRentalId(e.target.value)}
          placeholder="ID del alquiler (ej: 1)"
          className="flex-1 rounded-md border border-input bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          disabled={!rentalId}
          className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          <Search className="h-4 w-4" />
          Buscar
        </button>
      </form>

      {/* Loading */}
      {loading && <LoadingSpinner text="Buscando alquiler..." />}

      {/* Error */}
      {!loading && error && <ErrorMessage message={error} />}

      {/* Result */}
      {!loading && rental && (
        <div className="rounded-xl border border-border bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-500">Alquiler #</span>
              <span className="text-lg font-bold text-gray-900">{rental.id}</span>
            </div>
            <RentalStatusBadge status={rental.rentalStatus} />
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Car, label: 'Vehículo', value: rental.vehicleModel },
                { icon: Car, label: 'Placa', value: rental.vehiclePlate },
                { icon: Calendar, label: 'Inicio', value: formatDate(rental.startDate) },
                { icon: Calendar, label: 'Fin', value: formatDate(rental.endDate) },
                { icon: DollarSign, label: 'Precio/día', value: formatCurrency(rental.dailyPrice) },
                { icon: DollarSign, label: 'Total', value: formatCurrency(rental.totalPrice) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-lg bg-muted/40 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{value}</p>
                </div>
              ))}
            </div>

            {rental.rentalStatus === RENTAL_STATUS.ACTIVE && (
              <button
                onClick={() => setCancelOpen(true)}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors"
              >
                <Ban className="h-4 w-4" />
                Cancelar alquiler
              </button>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={cancelOpen}
        title="¿Cancelar alquiler?"
        description={`Se cancelará el alquiler #${rental?.id}. Esta acción no se puede deshacer.`}
        confirmLabel="Sí, cancelar"
        onConfirm={handleCancel}
        onCancel={() => setCancelOpen(false)}
        loading={cancelLoading}
      />
    </div>
  )
}
