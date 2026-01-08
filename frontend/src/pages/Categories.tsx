import { useEffect, useState } from 'react'
import axios from 'axios'
import { categoryService } from '@/services/api'
import { Category } from '@/types'
import { Plus, Edit, Trash2, Tag } from 'lucide-react'
import { useConfirm } from '@/components/ConfirmProvider'
import { useToast } from '@/components/ToastProvider'

export default function Categories() {
  const { confirm } = useConfirm()
  const { showToast } = useToast()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [newCategory, setNewCategory] = useState({ name: '', description: '' })
  const [editCategoryId, setEditCategoryId] = useState<number | null>(null)
  const [editCategory, setEditCategory] = useState({ name: '', description: '' })

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data as any
      return data?.message || data?.error || err.message || fallback
    }
    return err instanceof Error ? err.message : fallback
  }

  const fetchCategories = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await categoryService.getCategories()
      setCategories(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to fetch categories'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategory.name.trim()) {
      setError('Name is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      await categoryService.createCategory({
        name: newCategory.name.trim(),
        description: newCategory.description.trim() || undefined,
      })
      setShowAddModal(false)
      setNewCategory({ name: '', description: '' })
      await fetchCategories()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create category'))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    const ok = await confirm({
      title: 'Delete category',
      message: 'Are you sure you want to delete this category?',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    })
    if (!ok) return
    try {
      await categoryService.deleteCategory(id)
      await fetchCategories()
      showToast('Category deleted', 'success')
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to delete category')
      setError(msg)
      showToast(msg, 'error')
    }
  }

  const requestDelete = async (category: Category) => {
    if ((category.deviceCount || 0) > 0) {
      const msg = 'Cannot delete: this category is used by devices. Move devices to another category first.'
      setError(msg)
      showToast(msg, 'error')
      return
    }
    await handleDelete(category.id)
  }

  const openEdit = (category: Category) => {
    setError(null)
    setEditCategoryId(category.id)
    setEditCategory({
      name: category.name || '',
      description: category.description || '',
    })
    setShowEditModal(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (editCategoryId == null) return
    if (!editCategory.name.trim()) {
      setError('Name is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      await categoryService.updateCategory(editCategoryId, {
        name: editCategory.name.trim(),
        description: editCategory.description.trim() || undefined,
      })
      setShowEditModal(false)
      setEditCategoryId(null)
      await fetchCategories()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update category'))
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
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600">Manage device categories</p>
        </div>
        <button className="btn btn-primary btn-md" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Category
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
                  Description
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
              {categories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{category.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {category.description || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="badge badge-info">
                      {category.deviceCount || 0} devices
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-gray-400 hover:text-gray-600" onClick={() => openEdit(category)}>
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => requestDelete(category)}
                        className={`text-red-400 hover:text-red-600 ${(category.deviceCount || 0) > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title={(category.deviceCount || 0) > 0 ? 'Move devices out of this category before deleting' : 'Delete category'}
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

        {categories.length === 0 && (
          <div className="text-center py-12">
            <Tag className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No categories found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first category
            </p>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => (saving ? null : setShowAddModal(false))} />
          <div className="relative bg-white w-full max-w-lg mx-4 rounded-xl shadow-medium p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Add Category</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowAddModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleCreate}>
              <div>
                <label className="label">Name *</label>
                <input
                  className="input"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Laptops"
                  required
                />
              </div>

              <div>
                <label className="label">Description</label>
                <input
                  className="input"
                  value={newCategory.description}
                  onChange={(e) => setNewCategory((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Company laptops"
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
              <h2 className="text-lg font-semibold text-gray-900">Edit Category</h2>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => (saving ? null : setShowEditModal(false))}>
                ✕
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleUpdate}>
              <div>
                <label className="label">Name *</label>
                <input
                  className="input"
                  value={editCategory.name}
                  onChange={(e) => setEditCategory((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>

              <div>
                <label className="label">Description</label>
                <input
                  className="input"
                  value={editCategory.description}
                  onChange={(e) => setEditCategory((p) => ({ ...p, description: e.target.value }))}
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
