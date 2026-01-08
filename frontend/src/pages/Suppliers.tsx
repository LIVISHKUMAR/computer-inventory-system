import { useEffect, useState } from 'react'
import axios from 'axios'
import { supplierService } from '@/services/api'
import { Supplier } from '@/types'
import { Plus, Edit, Trash2, Truck, Phone, Mail } from 'lucide-react'
import { useConfirm } from '@/components/ConfirmProvider'
import { useToast } from '@/components/ToastProvider'

export default function Suppliers() {
  const { confirm } = useConfirm()
  const { showToast } = useToast()
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
  })
  const [editSupplierId, setEditSupplierId] = useState<number | null>(null)
  const [editSupplier, setEditSupplier] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
  })

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data as any
      return data?.message || data?.error || err.message || fallback
    }
    return err instanceof Error ? err.message : fallback
  }

  const fetchSuppliers = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await supplierService.getSuppliers()
      setSuppliers(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to fetch suppliers'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSuppliers()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSupplier.name.trim()) {
      setError('Name is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      await supplierService.createSupplier({
        name: newSupplier.name.trim(),
        contactPerson: newSupplier.contactPerson.trim() || undefined,
        email: newSupplier.email.trim() || undefined,
        phone: newSupplier.phone.trim() || undefined,
        address: newSupplier.address.trim() || undefined,
      })
      setShowAddModal(false)
      setNewSupplier({ name: '', contactPerson: '', email: '', phone: '', address: '' })
      await fetchSuppliers()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create supplier'))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    const ok = await confirm({
      title: 'Delete supplier',
      message: 'Are you sure you want to delete this supplier?',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    })
    if (!ok) return
    try {
      await supplierService.deleteSupplier(id)
      await fetchSuppliers()
      showToast('Supplier deleted', 'success')
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to delete supplier')
      setError(msg)
      showToast(msg, 'error')
    }
  }

  const requestDelete = async (supplier: Supplier) => {
    if ((supplier.deviceCount || 0) > 0) {
      const msg = 'Cannot delete: this supplier is used by devices. Move devices to another supplier first.'
      setError(msg)
      showToast(msg, 'error')
      return
    }
    await handleDelete(supplier.id)
  }

  const openEdit = (supplier: Supplier) => {
    setError(null)
    setEditSupplierId(supplier.id)
    setEditSupplier({
      name: supplier.name || '',
      contactPerson: supplier.contactPerson || '',
      email: supplier.email || '',
      phone: supplier.phone || '',
      address: supplier.address || '',
    })
    setShowEditModal(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (editSupplierId == null) return
    if (!editSupplier.name.trim()) {
      setError('Name is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      await supplierService.updateSupplier(editSupplierId, {
        name: editSupplier.name.trim(),
        contactPerson: editSupplier.contactPerson.trim() || undefined,
        email: editSupplier.email.trim() || undefined,
        phone: editSupplier.phone.trim() || undefined,
        address: editSupplier.address.trim() || undefined,
      })
      setShowEditModal(false)
      setEditSupplierId(null)
      await fetchSuppliers()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update supplier'))
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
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
          <h1 className="text-2xl font-bold text-gray-900">Suppliers</h1>
          <p className="text-gray-600">Manage device suppliers</p>
        </div>
        <button className="btn btn-primary btn-md" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Supplier
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact Person
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Devices
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {suppliers.map((supplier) => (
                <tr key={supplier.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Truck className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{supplier.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {supplier.contactPerson || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {supplier.email ? (
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {supplier.email}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {supplier.phone ? (
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-1" />
                        {supplier.phone}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="badge badge-info">
                      {supplier.deviceCount || 0} devices
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-gray-400 hover:text-gray-600" onClick={() => openEdit(supplier)}>
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => requestDelete(supplier)}
                        className={`text-red-400 hover:text-red-600 ${(supplier.deviceCount || 0) > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title={(supplier.deviceCount || 0) > 0 ? 'Move devices out of this supplier before deleting' : 'Delete supplier'}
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

        {suppliers.length === 0 && (
          <div className="text-center py-12">
            <Truck className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No suppliers found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first supplier
            </p>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => (saving ? null : setShowAddModal(false))} />
          <div className="relative bg-white w-full max-w-xl mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Add Supplier</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowAddModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleCreate}>
              <div>
                <label className="label">Name *</label>
                <input
                  className="input"
                  value={newSupplier.name}
                  onChange={(e) => setNewSupplier((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Dell"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Contact Person</label>
                  <input
                    className="input"
                    value={newSupplier.contactPerson}
                    onChange={(e) => setNewSupplier((p) => ({ ...p, contactPerson: e.target.value }))}
                    placeholder="Alex"
                  />
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input
                    className="input"
                    value={newSupplier.phone}
                    onChange={(e) => setNewSupplier((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+1 555 000 0000"
                  />
                </div>
              </div>

              <div>
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  value={newSupplier.email}
                  onChange={(e) => setNewSupplier((p) => ({ ...p, email: e.target.value }))}
                  placeholder="sales@example.com"
                />
              </div>

              <div>
                <label className="label">Address</label>
                <input
                  className="input"
                  value={newSupplier.address}
                  onChange={(e) => setNewSupplier((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Street, City"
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
          <div className="relative bg-white w-full max-w-xl mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Edit Supplier</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowEditModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleUpdate}>
              <div>
                <label className="label">Name *</label>
                <input
                  className="input"
                  value={editSupplier.name}
                  onChange={(e) => setEditSupplier((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Contact Person</label>
                  <input
                    className="input"
                    value={editSupplier.contactPerson}
                    onChange={(e) => setEditSupplier((p) => ({ ...p, contactPerson: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input
                    className="input"
                    value={editSupplier.phone}
                    onChange={(e) => setEditSupplier((p) => ({ ...p, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  value={editSupplier.email}
                  onChange={(e) => setEditSupplier((p) => ({ ...p, email: e.target.value }))}
                />
              </div>

              <div>
                <label className="label">Address</label>
                <input
                  className="input"
                  value={editSupplier.address}
                  onChange={(e) => setEditSupplier((p) => ({ ...p, address: e.target.value }))}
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
