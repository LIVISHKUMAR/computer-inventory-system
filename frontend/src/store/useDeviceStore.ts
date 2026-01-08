import { create } from 'zustand'
import { Device, DeviceFilters, PaginatedResponse } from '@/types'
import { deviceService } from '@/services/api'

interface DeviceStore {
  devices: Device[]
  currentDevice: Device | null
  loading: boolean
  error: string | null
  pagination: {
    totalElements: number
    totalPages: number
    size: number
    number: number
    first: boolean
    last: boolean
  }
  filters: DeviceFilters

  fetchDevices: (filters?: DeviceFilters) => Promise<void>
  fetchDevice: (id: number) => Promise<void>
  createDevice: (device: Partial<Device>) => Promise<Device>
  updateDevice: (id: number, device: Partial<Device>) => Promise<Device>
  deleteDevice: (id: number) => Promise<void>
  assignDevice: (deviceId: number, userId: number) => Promise<Device>
  unassignDevice: (deviceId: number) => Promise<Device>
  setFilters: (filters: DeviceFilters) => void
  clearError: () => void
}

export const useDeviceStore = create<DeviceStore>((set, get) => ({
  devices: [],
  currentDevice: null,
  loading: false,
  error: null,
  pagination: {
    totalElements: 0,
    totalPages: 0,
    size: 10,
    number: 0,
    first: true,
    last: true,
  },
  filters: {},

  fetchDevices: async (filters?: DeviceFilters) => {
    set({ loading: true, error: null })
    try {
      const response = await deviceService.getDevices(filters)
      set({
        devices: response.content,
        pagination: {
          totalElements: response.totalElements,
          totalPages: response.totalPages,
          size: response.size,
          number: response.number,
          first: response.first,
          last: response.last,
        },
        filters: filters || {},
        loading: false,
      })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch devices',
        loading: false 
      })
    }
  },

  fetchDevice: async (id: number) => {
    set({ loading: true, error: null })
    try {
      const device = await deviceService.getDevice(id)
      set({ currentDevice: device, loading: false })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch device',
        loading: false 
      })
    }
  },

  createDevice: async (device: Partial<Device>) => {
    set({ loading: true, error: null })
    try {
      const newDevice = await deviceService.createDevice(device)
      set(state => ({
        devices: [newDevice, ...state.devices],
        loading: false,
      }))
      return newDevice
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to create device',
        loading: false 
      })
      throw error
    }
  },

  updateDevice: async (id: number, device: Partial<Device>) => {
    set({ loading: true, error: null })
    try {
      const updatedDevice = await deviceService.updateDevice(id, device)
      set(state => ({
        devices: state.devices.map(d => d.id === id ? updatedDevice : d),
        currentDevice: state.currentDevice?.id === id ? updatedDevice : state.currentDevice,
        loading: false,
      }))
      return updatedDevice
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update device',
        loading: false 
      })
      throw error
    }
  },

  deleteDevice: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await deviceService.deleteDevice(id)
      set(state => ({
        devices: state.devices.filter(d => d.id !== id),
        loading: false,
      }))
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to delete device',
        loading: false 
      })
      throw error
    }
  },

  assignDevice: async (deviceId: number, userId: number) => {
    set({ loading: true, error: null })
    try {
      const updatedDevice = await deviceService.assignDevice(deviceId, userId)
      set(state => ({
        devices: state.devices.map(d => d.id === deviceId ? updatedDevice : d),
        currentDevice: state.currentDevice?.id === deviceId ? updatedDevice : state.currentDevice,
        loading: false,
      }))
      return updatedDevice
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to assign device',
        loading: false 
      })
      throw error
    }
  },

  unassignDevice: async (deviceId: number) => {
    set({ loading: true, error: null })
    try {
      const updatedDevice = await deviceService.unassignDevice(deviceId)
      set(state => ({
        devices: state.devices.map(d => d.id === deviceId ? updatedDevice : d),
        currentDevice: state.currentDevice?.id === deviceId ? updatedDevice : state.currentDevice,
        loading: false,
      }))
      return updatedDevice
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to unassign device',
        loading: false 
      })
      throw error
    }
  },

  setFilters: (filters: DeviceFilters) => {
    set({ filters })
  },

  clearError: () => {
    set({ error: null })
  },
}))
