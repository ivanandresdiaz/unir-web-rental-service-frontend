export interface VehicleRequest {
  brand: string
  model: string
  color: string
  plate: string
  active: boolean
  dailyPrice: number
  statusId: number
}

export interface VehicleResponse {
  id: number
  brand: string
  model: string
  color: string
  plate: string
  dailyPrice: number
  status: string
  active: boolean
  createdAt: string
}

export interface VehicleFilters {
  brand?: string
  model?: string
  statusCode?: string
}

export const VEHICLE_STATUS = {
  AVAILABLE: 'AVAILABLE',
  NOT_AVAILABLE: 'NOT_AVAILABLE',
} as const

export const STATUS_ID = {
  AVAILABLE: 1,
  NOT_AVAILABLE: 2,
} as const
