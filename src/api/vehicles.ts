import apiClient from './client'
import type { VehicleRequest, VehicleResponse, VehicleFilters } from '@/types/vehicle'

export const vehiclesApi = {
  getAll: (filters?: VehicleFilters) =>
    apiClient.get<VehicleResponse[]>('/api/v1/vehicle', { params: filters }).then((r) => r.data),

  getById: (id: number) =>
    apiClient.get<VehicleResponse>(`/api/v1/vehicle/${id}`).then((r) => r.data),

  create: (data: VehicleRequest) =>
    apiClient.post<VehicleResponse>('/api/v1/vehicle/', data).then((r) => r.data),

  update: (id: number, data: VehicleRequest) =>
    apiClient.put<VehicleResponse>(`/api/v1/vehicle/${id}`, data).then((r) => r.data),

  remove: (id: number) =>
    apiClient.delete(`/api/v1/vehicle/${id}`).then((r) => r.data),

  checkAvailability: (id: number) =>
    apiClient.get<boolean>(`/api/v1/vehicle/${id}/availability`).then((r) => r.data),

  updateStatus: (id: number, statusId: number) =>
    apiClient.put<VehicleResponse>(`/api/v1/vehicle/${id}/status/${statusId}`).then((r) => r.data),
}
