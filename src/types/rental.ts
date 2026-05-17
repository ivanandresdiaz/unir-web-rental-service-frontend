export interface RentalRequest {
  customerId: number
  vehicleId: number
  startDate: string
  endDate: string
}

export interface RentalResponse {
  id: number
  customerId: number
  vehicleId: number
  vehicleModel: string
  vehiclePlate: string
  rentalStatus: string
  startDate: string
  endDate: string
  dailyPrice: number
  totalPrice: number
}

export const RENTAL_STATUS = {
  ACTIVE: 'ACTIVE',
  CANCELLED: 'CANCELLED',
  COMPLETED: 'COMPLETED',
} as const
