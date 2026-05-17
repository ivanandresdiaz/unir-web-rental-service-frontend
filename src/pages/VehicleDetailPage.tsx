import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Car, CalendarPlus, Palette, Hash, Tag, Calendar } from 'lucide-react'
import { toast } from 'sonner'
import { useVehicle } from '@/hooks/useVehicle'
import { rentalsApi } from '@/api/rentals'
import { VehicleStatusBadge } from '@/components/vehicles/VehicleStatusBadge'
import { AvailabilityIndicator } from '@/components/vehicles/AvailabilityIndicator'
import { RentalForm } from '@/components/rentals/RentalForm'
import type { RentalFormData } from '@/components/rentals/RentalForm'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { formatCurrency, formatDate, toLocalDateTimeString } from '@/lib/utils'

export function VehicleDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const vehicleId = id ? parseInt(id) : null
  const { vehicle, available, loading, error } = useVehicle(vehicleId)

  const [showRentalForm, setShowRentalForm] = useState(false)
  const [rentLoading, setRentLoading] = useState(false)

  const handleRent = async (data: RentalFormData & { vehicleId: number }) => {
    setRentLoading(true)
    try {
      const startISO = toLocalDateTimeString(new Date(data.startDate))
      const endISO = toLocalDateTimeString(new Date(data.endDate))
      const rental = await rentalsApi.create({
        customerId: data.customerId,
        vehicleId: data.vehicleId,
        startDate: startISO,
        endDate: endISO,
      })
      toast.success('¡Alquiler creado exitosamente!')
      setShowRentalForm(false)
      navigate(`/alquileres?id=${rental.id}`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al crear el alquiler'
      toast.error(`No se pudo crear el alquiler: ${msg}`)
    } finally {
      setRentLoading(false)
    }
  }

  if (loading) return <LoadingSpinner text="Cargando vehículo..." />
  if (error) return <ErrorMessage message={error} />
  if (!vehicle) return null

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <Link
        to="/vehiculos"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al catálogo
      </Link>

      {/* Hero card */}
      <div className="rounded-2xl border border-border bg-white shadow-sm overflow-hidden">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center py-12">
          <Car className="h-24 w-24 text-primary/50" />
        </div>

        <div className="p-6 space-y-6">
          {/* Title */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{vehicle.brand}</h1>
              <p className="text-lg text-muted-foreground">{vehicle.model}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <VehicleStatusBadge status={vehicle.status} />
              <AvailabilityIndicator available={available} />
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { icon: Hash, label: 'Placa', value: vehicle.plate },
              { icon: Palette, label: 'Color', value: vehicle.color },
              { icon: Tag, label: 'Precio / día', value: formatCurrency(vehicle.dailyPrice) },
              { icon: Calendar, label: 'Registrado', value: formatDate(vehicle.createdAt) },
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

          {/* Rent button */}
          {!showRentalForm && (
            <button
              onClick={() => setShowRentalForm(true)}
              disabled={available === false}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CalendarPlus className="h-5 w-5" />
              {available === false ? 'Vehículo no disponible' : 'Alquilar este vehículo'}
            </button>
          )}

          {/* Rental form inline */}
          {showRentalForm && (
            <div className="rounded-lg border border-border p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4">
                Reservar — {vehicle.brand} {vehicle.model}
              </h3>
              <RentalForm
                vehicleId={vehicle.id}
                vehicleModel={`${vehicle.brand} ${vehicle.model}`}
                vehiclePlate={vehicle.plate}
                dailyPrice={vehicle.dailyPrice}
                onSubmit={handleRent}
                onCancel={() => setShowRentalForm(false)}
                loading={rentLoading}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
