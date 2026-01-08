import { useEffect, useState } from 'react'
import { useDeviceStore } from '@/store/useDeviceStore'
import axios from 'axios'
import { DeviceStatus, Category, Supplier, User } from '@/types'
import { categoryService, supplierService, userService } from '@/services/api'
import { useConfirm } from '@/components/ConfirmProvider'
import { useToast } from '@/components/ToastProvider'
import { 
  Plus, 
  Search, 
  Filter, 
  Package,
  Eye, 
  Edit, 
  Trash2,
  User as UserIcon,
  MapPin,
  
} from 'lucide-react'

export default function Inventory() {
  const { confirm } = useConfirm()
  const { showToast } = useToast()
  const { devices, loading, error, fetchDevices, deleteDevice, createDevice, updateDevice } = useDeviceStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<DeviceStatus | ''>('')
  const [showFilters, setShowFilters] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [newDevice, setNewDevice] = useState({
    assetId: '',
    name: '',
    serialNumber: '',
    status: DeviceStatus.IN_STOCK as DeviceStatus,
    categoryId: '' as '' | number,
    supplierId: '' as '' | number,
    assignedToId: '' as '' | number,
    location: '',
    purchaseCost: '' as '' | number,
    notes: '',
  })
  const [editDeviceId, setEditDeviceId] = useState<number | null>(null)
  const [editDevice, setEditDevice] = useState({
    assetId: '',
    name: '',
    serialNumber: '',
    status: DeviceStatus.IN_STOCK as DeviceStatus,
    categoryId: '' as '' | number,
    supplierId: '' as '' | number,
    assignedToId: '' as '' | number,
    location: '',
    purchaseCost: '' as '' | number,
    notes: '',
  })

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data as any
      return data?.message || data?.error || err.message || fallback
    }

    return err instanceof Error ? err.message : fallback
  }

  const openEdit = (device: any) => {
    setFormError(null)
    setEditDeviceId(device.id)
    setEditDevice({
      assetId: device.assetId || '',
      name: device.name || '',
      serialNumber: device.serialNumber || '',
      status: device.status || DeviceStatus.IN_STOCK,
      categoryId: device.category?.id ?? '',
      supplierId: device.supplier?.id ?? '',
      assignedToId: device.assignedTo?.id ?? '',
      location: device.location || '',
      purchaseCost: device.purchaseCost ?? '',
      notes: device.notes || '',
    })
    setShowEditModal(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (editDeviceId == null) return
    setFormError(null)
    if (!editDevice.assetId.trim() || !editDevice.name.trim()) {
      setFormError('Asset ID and Name are required')
      return
    }

    setSaving(true)
    try {
      await updateDevice(editDeviceId, {
        assetId: editDevice.assetId.trim(),
        name: editDevice.name.trim(),
        serialNumber: editDevice.serialNumber.trim() || undefined,
        status: editDevice.status,
        location: editDevice.location.trim() || undefined,
        purchaseCost: editDevice.purchaseCost === '' ? undefined : Number(editDevice.purchaseCost),
        notes: editDevice.notes.trim() || undefined,
        category: editDevice.categoryId === '' ? undefined : ({ id: editDevice.categoryId } as any),
        supplier: editDevice.supplierId === '' ? undefined : ({ id: editDevice.supplierId } as any),
        assignedTo: editDevice.assignedToId === '' ? undefined : ({ id: editDevice.assignedToId } as any),
      })
      setShowEditModal(false)
      setEditDeviceId(null)
      await fetchDevices({
        search: searchTerm || undefined,
        status: statusFilter || undefined,
      })
    } catch (err) {
      setFormError(getErrorMessage(err, 'Failed to update device'))
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    fetchDevices({
      search: searchTerm || undefined,
      status: statusFilter || undefined
    })
  }, [searchTerm, statusFilter])

  useEffect(() => {
    const fetchLookups = async () => {
      try {
        const [cats, sups, us] = await Promise.all([
          categoryService.getCategories(),
          supplierService.getSuppliers(),
          userService.getUsers(),
        ])
        setCategories(cats)
        setSuppliers(sups)
        setUsers(us)
      } catch {
        // ignore; form will still work without optional lookups
      }
    }

    fetchLookups()
  }, [])

  const getStatusBadgeClass = (status: DeviceStatus) => {
    switch (status) {
      case DeviceStatus.ASSIGNED:
        return 'badge-success'
      case DeviceStatus.IN_STOCK:
        return 'badge-warning'
      case DeviceStatus.FAULTY:
        return 'badge-danger'
      case DeviceStatus.DISPOSED:
        return 'badge-gray'
      default:
        return 'badge-gray'
    }
  }

  const handleDelete = async (id: number) => {
    const ok = await confirm({
      title: 'Delete device',
      message: 'Are you sure you want to delete this device?',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    })
    if (!ok) return
    try {
      await deleteDevice(id)
      showToast('Device deleted', 'success')
    } catch (error) {
      const msg = getErrorMessage(error, 'Failed to delete device')
      setFormError(msg)
      showToast(msg, 'error')
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (!newDevice.assetId.trim() || !newDevice.name.trim()) {
      setFormError('Asset ID and Name are required')
      return
    }

    setSaving(true)
    try {
      await createDevice({
        assetId: newDevice.assetId.trim(),
        name: newDevice.name.trim(),
        serialNumber: newDevice.serialNumber.trim() || undefined,
        status: newDevice.status,
        location: newDevice.location.trim() || undefined,
        purchaseCost: newDevice.purchaseCost === '' ? undefined : Number(newDevice.purchaseCost),
        notes: newDevice.notes.trim() || undefined,
        category: newDevice.categoryId === '' ? undefined : ({ id: newDevice.categoryId } as any),
        supplier: newDevice.supplierId === '' ? undefined : ({ id: newDevice.supplierId } as any),
        assignedTo: newDevice.assignedToId === '' ? undefined : ({ id: newDevice.assignedToId } as any),
      })

      setShowAddModal(false)
      setNewDevice({
        assetId: '',
        name: '',
        serialNumber: '',
        status: DeviceStatus.IN_STOCK,
        categoryId: '',
        supplierId: '',
        assignedToId: '',
        location: '',
        purchaseCost: '',
        notes: '',
      })
      await fetchDevices({
        search: searchTerm || undefined,
        status: statusFilter || undefined,
      })
    } catch (err) {
      setFormError(getErrorMessage(err, 'Failed to create device'))
    } finally {
      setSaving(false)
    }
  }

  if (loading && devices.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
          <p className="text-gray-600">Manage your computer inventory</p>
        </div>
        <button className="btn btn-primary btn-md" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Device
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search devices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as DeviceStatus | '')}
              className="input"
            >
              <option value="">All Status</option>
              <option value={DeviceStatus.ASSIGNED}>Assigned</option>
              <option value={DeviceStatus.IN_STOCK}>In Stock</option>
              <option value={DeviceStatus.FAULTY}>Faulty</option>
              <option value={DeviceStatus.DISPOSED}>Disposed</option>
            </select>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-outline btn-sm"
            >
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {formError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {formError}
        </div>
      )}

      {/* Devices Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Asset ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {devices.map((device) => (
                <tr key={device.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {device.assetId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {device.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {device.category?.name || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`badge ${getStatusBadgeClass(device.status)}`}>
                      {device.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {device.assignedTo ? (
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 mr-1" />
                        {device.assignedTo.name}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {device.location ? (
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {device.location}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-gray-400 hover:text-gray-600">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600" onClick={() => openEdit(device)}>
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(device.id)}
                        className="text-red-400 hover:text-red-600"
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

        {devices.length === 0 && !loading && (
          <div className="text-center py-12">
            <Package className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No devices found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter 
                ? 'Try adjusting your search or filter criteria' 
                : 'Get started by adding your first device'}
            </p>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => (saving ? null : setShowAddModal(false))} />
          <div className="relative bg-white w-full max-w-2xl mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Add Device</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowAddModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleCreate}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Asset ID *</label>
                  <input
                    className="input"
                    value={newDevice.assetId}
                    onChange={(e) => setNewDevice((p) => ({ ...p, assetId: e.target.value }))}
                    placeholder="ASSET-001"
                    required
                  />
                </div>
                <div>
                  <label className="label">Name *</label>
                  <input
                    className="input"
                    value={newDevice.name}
                    onChange={(e) => setNewDevice((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Dell Latitude"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Serial Number</label>
                  <input
                    className="input"
                    value={newDevice.serialNumber}
                    onChange={(e) => setNewDevice((p) => ({ ...p, serialNumber: e.target.value }))}
                    placeholder="SN123"
                  />
                </div>
                <div>
                  <label className="label">Status</label>
                  <select
                    className="input"
                    value={newDevice.status}
                    onChange={(e) => setNewDevice((p) => ({ ...p, status: e.target.value as DeviceStatus }))}
                  >
                    <option value={DeviceStatus.IN_STOCK}>In Stock</option>
                    <option value={DeviceStatus.ASSIGNED}>Assigned</option>
                    <option value={DeviceStatus.FAULTY}>Faulty</option>
                    <option value={DeviceStatus.DISPOSED}>Disposed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="label">Category</label>
                  <select
                    className="input"
                    value={newDevice.categoryId}
                    onChange={(e) => setNewDevice((p) => ({ ...p, categoryId: e.target.value ? Number(e.target.value) : '' }))}
                  >
                    <option value="">None</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Supplier</label>
                  <select
                    className="input"
                    value={newDevice.supplierId}
                    onChange={(e) => setNewDevice((p) => ({ ...p, supplierId: e.target.value ? Number(e.target.value) : '' }))}
                  >
                    <option value="">None</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Assign To</label>
                  <select
                    className="input"
                    value={newDevice.assignedToId}
                    onChange={(e) => setNewDevice((p) => ({ ...p, assignedToId: e.target.value ? Number(e.target.value) : '' }))}
                  >
                    <option value="">Unassigned</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Location</label>
                  <input
                    className="input"
                    value={newDevice.location}
                    onChange={(e) => setNewDevice((p) => ({ ...p, location: e.target.value }))}
                    placeholder="HQ - Floor 2"
                  />
                </div>
                <div>
                  <label className="label">Purchase Cost</label>
                  <input
                    className="input"
                    type="number"
                    value={newDevice.purchaseCost}
                    onChange={(e) => setNewDevice((p) => ({ ...p, purchaseCost: e.target.value === '' ? '' : Number(e.target.value) }))}
                    placeholder="1000"
                    min={0}
                  />
                </div>
              </div>

              <div>
                <label className="label">Notes</label>
                <input
                  className="input"
                  value={newDevice.notes}
                  onChange={(e) => setNewDevice((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Optional notes"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn btn-secondary btn-md" onClick={() => setShowAddModal(false)} disabled={saving}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-md" disabled={saving}>
                  {saving ? 'Saving...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => (saving ? null : setShowEditModal(false))} />
          <div className="relative bg-white w-full max-w-2xl mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Edit Device</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowEditModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Asset ID *</label>
                  <input
                    className="input"
                    value={editDevice.assetId}
                    onChange={(e) => setEditDevice((p) => ({ ...p, assetId: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="label">Name *</label>
                  <input
                    className="input"
                    value={editDevice.name}
                    onChange={(e) => setEditDevice((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Serial Number</label>
                  <input
                    className="input"
                    value={editDevice.serialNumber}
                    onChange={(e) => setEditDevice((p) => ({ ...p, serialNumber: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Status</label>
                  <select
                    className="input"
                    value={editDevice.status}
                    onChange={(e) => setEditDevice((p) => ({ ...p, status: e.target.value as DeviceStatus }))}
                  >
                    <option value={DeviceStatus.IN_STOCK}>In Stock</option>
                    <option value={DeviceStatus.ASSIGNED}>Assigned</option>
                    <option value={DeviceStatus.FAULTY}>Faulty</option>
                    <option value={DeviceStatus.DISPOSED}>Disposed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="label">Category</label>
                  <select
                    className="input"
                    value={editDevice.categoryId}
                    onChange={(e) => setEditDevice((p) => ({ ...p, categoryId: e.target.value ? Number(e.target.value) : '' }))}
                  >
                    <option value="">None</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Supplier</label>
                  <select
                    className="input"
                    value={editDevice.supplierId}
                    onChange={(e) => setEditDevice((p) => ({ ...p, supplierId: e.target.value ? Number(e.target.value) : '' }))}
                  >
                    <option value="">None</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Assign To</label>
                  <select
                    className="input"
                    value={editDevice.assignedToId}
                    onChange={(e) => setEditDevice((p) => ({ ...p, assignedToId: e.target.value ? Number(e.target.value) : '' }))}
                  >
                    <option value="">Unassigned</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Location</label>
                  <input
                    className="input"
                    value={editDevice.location}
                    onChange={(e) => setEditDevice((p) => ({ ...p, location: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Purchase Cost</label>
                  <input
                    className="input"
                    type="number"
                    value={editDevice.purchaseCost}
                    onChange={(e) => setEditDevice((p) => ({ ...p, purchaseCost: e.target.value === '' ? '' : Number(e.target.value) }))}
                    min={0}
                  />
                </div>
              </div>

              <div>
                <label className="label">Notes</label>
                <input
                  className="input"
                  value={editDevice.notes}
                  onChange={(e) => setEditDevice((p) => ({ ...p, notes: e.target.value }))}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn btn-secondary btn-md" onClick={() => setShowEditModal(false)} disabled={saving}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-md" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
