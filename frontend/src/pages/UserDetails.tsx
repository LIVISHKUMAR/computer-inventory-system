import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { credentialService, deviceService, userService } from '@/services/api'
import { Device, DeviceCredential, User } from '@/types'
import { ArrowLeft, Eye, EyeOff, KeyRound, Monitor, Plus, Trash2, User as UserIcon } from 'lucide-react'
import { useConfirm } from '@/components/ConfirmProvider'
import { useToast } from '@/components/ToastProvider'

export default function UserDetails() {
  const { confirm } = useConfirm()
  const { showToast } = useToast()
  const { id } = useParams()
  const userId = useMemo(() => (id ? Number(id) : NaN), [id])

  const [user, setUser] = useState<User | null>(null)
  const [devices, setDevices] = useState<Device[]>([])
  const [selectedDeviceId, setSelectedDeviceId] = useState<number | null>(null)
  const [credentials, setCredentials] = useState<DeviceCredential[]>([])
  const [credLoading, setCredLoading] = useState(false)
  const [credError, setCredError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showCredentialModal, setShowCredentialModal] = useState(false)
  const [savingCredential, setSavingCredential] = useState(false)
  const [editingCredentialId, setEditingCredentialId] = useState<number | null>(null)
  const [credentialModalError, setCredentialModalError] = useState<string | null>(null)
  const [credentialForm, setCredentialForm] = useState({
    label: '',
    username: '',
    password: '',
    url: '',
    notes: '',
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data as any
      const status = err.response?.status
      const message = data?.message || data?.error || err.message || fallback

      if (status === 404 && message === 'No message available') {
        return 'Credentials API not available (404). Restart the backend after adding the credentials feature.'
      }

      return message
    }
    return err instanceof Error ? err.message : fallback
  }

  useEffect(() => {
    const fetchData = async () => {
      if (!Number.isFinite(userId)) {
        setError('Invalid user id')
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)
      try {
        const [u, devicePage] = await Promise.all([
          userService.getUser(userId),
          deviceService.getDevices({ assignedToId: userId, page: 0, size: 100 }),
        ])
        setUser(u)
        setDevices(devicePage.content)
        const first = devicePage.content[0]
        setSelectedDeviceId(first ? first.id : null)
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load user details'))
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [userId])

  useEffect(() => {
    const fetchCredentials = async () => {
      if (!selectedDeviceId) {
        setCredentials([])
        return
      }

      setCredLoading(true)
      setCredError(null)
      try {
        const data = await credentialService.getDeviceCredentials(selectedDeviceId)
        setCredentials(data)
      } catch (err) {
        setCredError(getErrorMessage(err, 'Failed to load credentials'))
      } finally {
        setCredLoading(false)
      }
    }

    fetchCredentials()
  }, [selectedDeviceId])

  const openCreateCredential = () => {
    if (!selectedDeviceId) {
      setCredError('Select a system first')
      return
    }
    setEditingCredentialId(null)
    setCredentialModalError(null)
    setCredentialForm({ label: '', username: '', password: '', url: '', notes: '' })
    setShowCredentialModal(true)
  }

  const openEditCredential = (cred: DeviceCredential) => {
    setEditingCredentialId(cred.id)
    setCredentialModalError(null)
    setCredentialForm({
      label: cred.label || '',
      username: cred.username || '',
      password: cred.password || '',
      url: cred.url || '',
      notes: cred.notes || '',
    })
    setShowCredentialModal(true)
  }

  const saveCredential = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDeviceId) {
      setCredentialModalError('Select a system first')
      return
    }
    if (!credentialForm.label.trim()) {
      setCredentialModalError('Label is required')
      return
    }

    setSavingCredential(true)
    setCredError(null)
    setCredentialModalError(null)
    try {
      if (editingCredentialId) {
        await credentialService.updateDeviceCredential(selectedDeviceId, editingCredentialId, {
          label: credentialForm.label.trim(),
          username: credentialForm.username.trim() || undefined,
          password: credentialForm.password || undefined,
          url: credentialForm.url.trim() || undefined,
          notes: credentialForm.notes || undefined,
        })
      } else {
        await credentialService.createDeviceCredential(selectedDeviceId, {
          label: credentialForm.label.trim(),
          username: credentialForm.username.trim() || undefined,
          password: credentialForm.password || undefined,
          url: credentialForm.url.trim() || undefined,
          notes: credentialForm.notes || undefined,
        })
      }

      const data = await credentialService.getDeviceCredentials(selectedDeviceId)
      setCredentials(data)
      setShowCredentialModal(false)
      showToast(editingCredentialId ? 'Credential updated' : 'Credential saved', 'success')
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to save credential')
      setCredError(msg)
      setCredentialModalError(msg)
      showToast(msg, 'error')
    } finally {
      setSavingCredential(false)
    }
  }

  const deleteCredential = async (cred: DeviceCredential) => {
    if (!selectedDeviceId) return
    const ok = await confirm({
      title: 'Delete credential',
      message: `Delete credential "${cred.label}"?`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
    })
    if (!ok) return
    try {
      await credentialService.deleteDeviceCredential(selectedDeviceId, cred.id)
      const data = await credentialService.getDeviceCredentials(selectedDeviceId)
      setCredentials(data)
      showToast('Credential deleted', 'success')
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to delete credential')
      setCredError(msg)
      showToast(msg, 'error')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: 'var(--primary)' }}></div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="space-y-4">
        <Link to="/users" className="inline-flex items-center text-sm" style={{ color: 'var(--primary)' }}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Users
        </Link>
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error || 'User not found'}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/users" className="inline-flex items-center text-sm" style={{ color: 'var(--primary)' }}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Link>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>{user.name}</h1>
          <p style={{ color: 'var(--muted)' }}>User profile and assigned systems</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-1">
          <div className="flex items-center mb-4">
            <div className="p-3 rounded-full" style={{ backgroundColor: 'var(--primary-soft)' }}>
              <UserIcon className="h-6 w-6" style={{ color: 'var(--primary)' }} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium" style={{ color: 'var(--muted)' }}>User</p>
              <p className="font-semibold" style={{ color: 'var(--text)' }}>{user.name}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span style={{ color: 'var(--muted)' }}>Email</span>
              <span style={{ color: 'var(--text)' }}>{user.email || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--muted)' }}>Department</span>
              <span style={{ color: 'var(--text)' }}>{user.department || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--muted)' }}>Position</span>
              <span style={{ color: 'var(--text)' }}>{user.position || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--muted)' }}>Phone</span>
              <span style={{ color: 'var(--text)' }}>{user.phone || '-'}</span>
            </div>
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>Systems</h2>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>Devices assigned to this user</p>
            </div>
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm" style={{ backgroundColor: 'var(--primary-soft)', color: 'var(--primary-soft-text)' }}>
              <Monitor className="h-4 w-4 mr-2" />
              {devices.length} systems
            </div>
          </div>

          <div className="mb-4">
            <label className="label">Select system</label>
            <select
              className="input"
              value={selectedDeviceId ?? ''}
              onChange={(e) => setSelectedDeviceId(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">None</option>
              {devices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.assetId} - {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y" style={{ borderColor: 'var(--border)' }}>
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Asset ID</th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {devices.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50" style={{ backgroundColor: 'transparent' }}>
                    <td className="px-4 py-2 text-sm" style={{ color: 'var(--text)' }}>{d.assetId}</td>
                    <td className="px-4 py-2 text-sm" style={{ color: 'var(--text)' }}>{d.name}</td>
                    <td className="px-4 py-2 text-sm" style={{ color: 'var(--muted)' }}>{d.status.replace('_', ' ')}</td>
                  </tr>
                ))}
                {devices.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-6 text-center text-sm" style={{ color: 'var(--muted)' }}>
                      No systems assigned
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-md font-semibold" style={{ color: 'var(--text)' }}>System Credentials</h3>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>
                  Store login details for each system (encrypted in database)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn btn-secondary btn-md" type="button" onClick={() => setShowPassword((p) => !p)}>
                  {showPassword ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                  {showPassword ? 'Hide' : 'Show'}
                </button>
                <button className="btn btn-primary btn-md" type="button" onClick={openCreateCredential}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Credential
                </button>
              </div>
            </div>

            {credError && (
              <div className="mt-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {credError}
              </div>
            )}

            <div className="mt-4 card p-4">
              {credLoading ? (
                <div className="text-sm" style={{ color: 'var(--muted)' }}>Loading credentials...</div>
              ) : credentials.length === 0 ? (
                <div className="text-sm" style={{ color: 'var(--muted)' }}>
                  {selectedDeviceId ? 'No credentials saved for this system yet.' : 'Select a system to view credentials.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {credentials.map((c) => (
                    <div key={c.id} className="border rounded-lg p-3" style={{ borderColor: 'var(--border)' }}>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center">
                            <KeyRound className="h-4 w-4 mr-2" style={{ color: 'var(--muted)' }} />
                            <span className="font-medium" style={{ color: 'var(--text)' }}>{c.label}</span>
                          </div>
                          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            <div>
                              <span style={{ color: 'var(--muted)' }}>Username: </span>
                              <span style={{ color: 'var(--text)' }}>{c.username || '-'}</span>
                            </div>
                            <div>
                              <span style={{ color: 'var(--muted)' }}>Password: </span>
                              <span style={{ color: 'var(--text)' }}>{showPassword ? (c.password || '-') : '••••••••'}</span>
                            </div>
                            <div className="sm:col-span-2">
                              <span style={{ color: 'var(--muted)' }}>URL: </span>
                              <span style={{ color: 'var(--text)' }}>{c.url || '-'}</span>
                            </div>
                            <div className="sm:col-span-2">
                              <span style={{ color: 'var(--muted)' }}>Notes: </span>
                              <span style={{ color: 'var(--text)' }}>{c.notes || '-'}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="btn btn-secondary btn-sm" type="button" onClick={() => openEditCredential(c)}>
                            Edit
                          </button>
                          <button className="btn btn-secondary btn-sm" type="button" onClick={() => deleteCredential(c)}>
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showCredentialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => (savingCredential ? null : setShowCredentialModal(false))} />
          <div className="relative bg-white w-full max-w-xl mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingCredentialId ? 'Edit Credential' : 'Add Credential'}
              </h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (savingCredential ? null : setShowCredentialModal(false))}>
                ✕
              </button>
            </div>

            {credentialModalError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
                {credentialModalError}
              </div>
            )}

            <form className="space-y-4" onSubmit={saveCredential}>
              <div>
                <label className="label">Label *</label>
                <input
                  className="input"
                  value={credentialForm.label}
                  onChange={(e) => setCredentialForm((p) => ({ ...p, label: e.target.value }))}
                  placeholder="Windows Login"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Username (optional)</label>
                  <input
                    className="input"
                    value={credentialForm.username}
                    onChange={(e) => setCredentialForm((p) => ({ ...p, username: e.target.value }))}
                    placeholder="Administrator"
                  />
                </div>
                <div>
                  <label className="label">Password (optional)</label>
                  <input
                    className="input"
                    value={credentialForm.password}
                    onChange={(e) => setCredentialForm((p) => ({ ...p, password: e.target.value }))}
                    placeholder="Password"
                    type={showPassword ? 'text' : 'password'}
                  />
                </div>
              </div>

              <div>
                <label className="label">URL (optional)</label>
                <input
                  className="input"
                  value={credentialForm.url}
                  onChange={(e) => setCredentialForm((p) => ({ ...p, url: e.target.value }))}
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="label">Notes (optional)</label>
                <input
                  className="input"
                  value={credentialForm.notes}
                  onChange={(e) => setCredentialForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Optional notes"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn btn-secondary btn-md" onClick={() => setShowCredentialModal(false)} disabled={savingCredential}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-md" disabled={savingCredential}>
                  {savingCredential ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
