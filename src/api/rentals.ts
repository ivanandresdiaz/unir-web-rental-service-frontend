import apiClient from './client'
import type { RentalRequest, RentalResponse } from '@/types/rental'

export const rentalsApi = {
  create: (data: RentalRequest) =>
    apiClient.post<RentalResponse>('/api/v1/operation/rent', data).then((r) => r.data),

  getById: (id: number) =>
    apiClient.get<RentalResponse>(`/api/v1/operation/rent/${id}`).then((r) => r.data),

  cancel: (id: number) =>
    apiClient.put<RentalResponse>(`/api/v1/operation/rent/${id}/cancel`).then((r) => r.data),
}
