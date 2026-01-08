import { useEffect, useState } from 'react'
import axios from 'axios'
import { userService } from '@/services/api'
import { User } from '@/types'
import { Plus, Edit, Trash2, Users as UsersIcon, Mail, Building } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useConfirm } from '@/components/ConfirmProvider'
import { useToast } from '@/components/ToastProvider'

export default function Users() {
  const navigate = useNavigate()
  const { confirm } = useConfirm()
  const { showToast } = useToast()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
    phone: '',
  })
  const [editUserId, setEditUserId] = useState<number | null>(null)
  const [editUser, setEditUser] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
    phone: '',
  })

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data as any
      return data?.message || data?.error || err.message || fallback
    }
    return err instanceof Error ? err.message : fallback
  }

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await userService.getUsers()
      setUsers(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to fetch users'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newUser.name.trim()) {
      setError('Name is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      await userService.createUser({
        name: newUser.name.trim(),
        email: newUser.email.trim() || undefined,
        department: newUser.department.trim() || undefined,
        position: newUser.position.trim() || undefined,
        phone: newUser.phone.trim() || undefined,
      })
      setShowAddModal(false)
      setNewUser({ name: '', email: '', department: '', position: '', phone: '' })
      await fetchUsers()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create user'))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    const ok = await confirm({
      title: 'Delete user',
      message: 'Are you sure you want to delete this user?',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    })
    if (!ok) return
    try {
      await userService.deleteUser(id)
      await fetchUsers()
      showToast('User deleted', 'success')
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to delete user')
      setError(msg)
      showToast(msg, 'error')
    }
  }

  const requestDelete = async (user: User) => {
    if ((user.deviceCount || 0) > 0) {
      const msg = 'Cannot delete: this user has devices assigned. Unassign devices first.'
      setError(msg)
      showToast(msg, 'error')
      return
    }
    await handleDelete(user.id)
  }

  const openEdit = (user: User) => {
    setError(null)
    setEditUserId(user.id)
    setEditUser({
      name: user.name || '',
      email: user.email || '',
      department: user.department || '',
      position: user.position || '',
      phone: user.phone || '',
    })
    setShowEditModal(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (editUserId == null) return
    if (!editUser.name.trim()) {
      setError('Name is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      await userService.updateUser(editUserId, {
        name: editUser.name.trim(),
        email: editUser.email.trim() || undefined,
        department: editUser.department.trim() || undefined,
        position: editUser.position.trim() || undefined,
        phone: editUser.phone.trim() || undefined,
      })
      setShowEditModal(false)
      setEditUserId(null)
      await fetchUsers()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update user'))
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
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600">Manage users for device assignment</p>
        </div>
        <button className="btn btn-primary btn-md" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add User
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
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Position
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
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/users/${user.id}`)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <UsersIcon className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.email ? (
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {user.email}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.department ? (
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-1" />
                        {user.department}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.position || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="badge badge-info">
                      {user.deviceCount || 0} devices
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        className="text-gray-400 hover:text-gray-600"
                        onClick={(e) => {
                          e.stopPropagation()
                          openEdit(user)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          requestDelete(user)
                        }}
                        className={`text-red-400 hover:text-red-600 ${(user.deviceCount || 0) > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title={(user.deviceCount || 0) > 0 ? 'Unassign devices before deleting' : 'Delete user'}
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

        {users.length === 0 && (
          <div className="text-center py-12">
            <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No users found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first user
            </p>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => (saving ? null : setShowAddModal(false))} />
          <div className="relative bg-white w-full max-w-lg mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Add User</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowAddModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleCreate}>
              <div>
                <label className="label">Name *</label>
                <input
                  className="input"
                  value={newUser.name}
                  onChange={(e) => setNewUser((p) => ({ ...p, name: e.target.value }))}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="label">Email</label>
                <input
                  className="input"
                  value={newUser.email}
                  onChange={(e) => setNewUser((p) => ({ ...p, email: e.target.value }))}
                  placeholder="john@example.com"
                  type="email"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Department</label>
                  <input
                    className="input"
                    value={newUser.department}
                    onChange={(e) => setNewUser((p) => ({ ...p, department: e.target.value }))}
                    placeholder="IT"
                  />
                </div>
                <div>
                  <label className="label">Position</label>
                  <input
                    className="input"
                    value={newUser.position}
                    onChange={(e) => setNewUser((p) => ({ ...p, position: e.target.value }))}
                    placeholder="Engineer"
                  />
                </div>
              </div>

              <div>
                <label className="label">Phone</label>
                <input
                  className="input"
                  value={newUser.phone}
                  onChange={(e) => setNewUser((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+1 555 000 0000"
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
          <div className="relative bg-white w-full max-w-lg mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Edit User</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowEditModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleUpdate}>
              <div>
                <label className="label">Name *</label>
                <input
                  className="input"
                  value={editUser.name}
                  onChange={(e) => setEditUser((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>

              <div>
                <label className="label">Email</label>
                <input
                  className="input"
                  value={editUser.email}
                  onChange={(e) => setEditUser((p) => ({ ...p, email: e.target.value }))}
                  type="email"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Department</label>
                  <input
                    className="input"
                    value={editUser.department}
                    onChange={(e) => setEditUser((p) => ({ ...p, department: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Position</label>
                  <input
                    className="input"
                    value={editUser.position}
                    onChange={(e) => setEditUser((p) => ({ ...p, position: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="label">Phone</label>
                <input
                  className="input"
                  value={editUser.phone}
                  onChange={(e) => setEditUser((p) => ({ ...p, phone: e.target.value }))}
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
