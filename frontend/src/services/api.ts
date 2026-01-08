import axios from 'axios'
import { Device, Category, Supplier, User, DeviceHistory, DashboardSummary, PaginatedResponse, DeviceFilters, DeviceCredential } from '@/types'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const deviceService = {
  getDevices: async (filters?: DeviceFilters): Promise<PaginatedResponse<Device>> => {
    const params = new URLSearchParams()
    if (filters?.search) params.append('search', filters.search)
    if (filters?.status) params.append('status', filters.status)
    if (filters?.categoryId) params.append('categoryId', filters.categoryId.toString())
    if (filters?.supplierId) params.append('supplierId', filters.supplierId.toString())
    if (filters?.assignedToId) params.append('assignedToId', filters.assignedToId.toString())
    if (filters?.page) params.append('page', filters.page.toString())
    if (filters?.size) params.append('size', filters.size.toString())
    if (filters?.sort) params.append('sort', filters.sort)

    const response = await api.get(`/devices?${params}`)
    return response.data
  },

  getDevice: async (id: number): Promise<Device> => {
    const response = await api.get(`/devices/${id}`)
    return response.data
  },

  createDevice: async (device: Partial<Device>): Promise<Device> => {
    const response = await api.post('/devices', device)
    return response.data
  },

  updateDevice: async (id: number, device: Partial<Device>): Promise<Device> => {
    const response = await api.put(`/devices/${id}`, device)
    return response.data
  },

  deleteDevice: async (id: number): Promise<void> => {
    await api.delete(`/devices/${id}`)
  },

  assignDevice: async (deviceId: number, userId: number): Promise<Device> => {
    const response = await api.put(`/devices/${deviceId}/assign/${userId}`)
    return response.data
  },

  unassignDevice: async (deviceId: number): Promise<Device> => {
    const response = await api.put(`/devices/${deviceId}/unassign`)
    return response.data
  },

  getDeviceHistory: async (deviceId: number): Promise<DeviceHistory[]> => {
    const response = await api.get(`/devices/${deviceId}/history`)
    return response.data
  },
}

export const categoryService = {
  getCategories: async (): Promise<Category[]> => {
    const response = await api.get('/categories')
    return response.data
  },

  getCategory: async (id: number): Promise<Category> => {
    const response = await api.get(`/categories/${id}`)
    return response.data
  },

  createCategory: async (category: Partial<Category>): Promise<Category> => {
    const response = await api.post('/categories', category)
    return response.data
  },

  updateCategory: async (id: number, category: Partial<Category>): Promise<Category> => {
    const response = await api.put(`/categories/${id}`, category)
    return response.data
  },

  deleteCategory: async (id: number): Promise<void> => {
    await api.delete(`/categories/${id}`)
  },
}

export const supplierService = {
  getSuppliers: async (): Promise<Supplier[]> => {
    const response = await api.get('/suppliers')
    return response.data
  },

  getSupplier: async (id: number): Promise<Supplier> => {
    const response = await api.get(`/suppliers/${id}`)
    return response.data
  },

  createSupplier: async (supplier: Partial<Supplier>): Promise<Supplier> => {
    const response = await api.post('/suppliers', supplier)
    return response.data
  },

  updateSupplier: async (id: number, supplier: Partial<Supplier>): Promise<Supplier> => {
    const response = await api.put(`/suppliers/${id}`, supplier)
    return response.data
  },

  deleteSupplier: async (id: number): Promise<void> => {
    await api.delete(`/suppliers/${id}`)
  },
}

export const userService = {
  getUsers: async (): Promise<User[]> => {
    const response = await api.get('/users')
    return response.data
  },

  getUser: async (id: number): Promise<User> => {
    const response = await api.get(`/users/${id}`)
    return response.data
  },

  searchUsers: async (searchTerm: string): Promise<User[]> => {
    const response = await api.get(`/users/search?searchTerm=${searchTerm}`)
    return response.data
  },

  createUser: async (user: Partial<User>): Promise<User> => {
    const response = await api.post('/users', user)
    return response.data
  },

  updateUser: async (id: number, user: Partial<User>): Promise<User> => {
    const response = await api.put(`/users/${id}`, user)
    return response.data
  },

  deleteUser: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`)
  },
}

export const dashboardService = {
  getSummary: async (): Promise<DashboardSummary> => {
    const response = await api.get('/dashboard/summary')
    return response.data
  },
}

export const reportService = {
  exportDevicesToCSV: async (): Promise<Blob> => {
    const response = await api.get('/reports/devices/export', {
      responseType: 'blob',
    })
    return response.data
  },

  getStatusSummary: async (): Promise<Record<string, number>> => {
    const response = await api.get('/reports/status-summary')
    return response.data
  },
}

export const credentialService = {
  getDeviceCredentials: async (deviceId: number): Promise<DeviceCredential[]> => {
    const response = await api.get(`/devices/${deviceId}/credentials`)
    return response.data
  },

  createDeviceCredential: async (deviceId: number, credential: Partial<DeviceCredential>): Promise<DeviceCredential> => {
    const response = await api.post(`/devices/${deviceId}/credentials`, credential)
    return response.data
  },

  updateDeviceCredential: async (
    deviceId: number,
    credentialId: number,
    credential: Partial<DeviceCredential>
  ): Promise<DeviceCredential> => {
    const response = await api.put(`/devices/${deviceId}/credentials/${credentialId}`, credential)
    return response.data
  },

  deleteDeviceCredential: async (deviceId: number, credentialId: number): Promise<void> => {
    await api.delete(`/devices/${deviceId}/credentials/${credentialId}`)
  },
}

export default api
