export interface Device {
  id: number;
  assetId: string;
  name: string;
  serialNumber?: string;
  category?: Category;
  supplier?: Supplier;
  assignedTo?: User;
  status: DeviceStatus;
  location?: string;
  purchaseDate?: string;
  warrantyExpiry?: string;
  purchaseCost?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  deviceCount?: number;
}

export interface Supplier {
  id: number;
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
  deviceCount?: number;
}

export interface User {
  id: number;
  name: string;
  email?: string;
  department?: string;
  position?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
  deviceCount?: number;
}

export interface DeviceHistory {
  id: number;
  deviceId: number;
  deviceAssetId: string;
  action: DeviceHistoryAction;
  description?: string;
  performedBy?: string;
  performedAt: string;
}

export interface DeviceCredential {
  id: number;
  deviceId: number;
  label: string;
  username?: string;
  password?: string;
  url?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardSummary {
  totalDevices: number;
  assignedDevices: number;
  inStockDevices: number;
  faultyDevices: number;
  disposedDevices: number;
  devicesByCategory: Record<string, number>;
  devicesByStatus: Record<string, number>;
  totalCategories: number;
  totalSuppliers: number;
  totalUsers: number;
}

export enum DeviceStatus {
  ASSIGNED = 'ASSIGNED',
  IN_STOCK = 'IN_STOCK',
  FAULTY = 'FAULTY',
  DISPOSED = 'DISPOSED'
}

export enum DeviceHistoryAction {
  CREATED = 'CREATED',
  UPDATED = 'UPDATED',
  ASSIGNED = 'ASSIGNED',
  UNASSIGNED = 'UNASSIGNED',
  MARKED_FAULTY = 'MARKED_FAULTY',
  REPAIRED = 'REPAIRED',
  DISPOSED = 'DISPOSED'
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface DeviceFilters {
  search?: string;
  status?: DeviceStatus;
  categoryId?: number;
  supplierId?: number;
  assignedToId?: number;
  page?: number;
  size?: number;
  sort?: string;
}
