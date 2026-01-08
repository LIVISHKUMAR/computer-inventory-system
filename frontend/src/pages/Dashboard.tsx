import { useEffect, useState } from 'react'
import { dashboardService } from '@/services/api'
import { DashboardSummary } from '@/types'
import { 
  Package, 
  Users, 
  CheckCircle, 
  AlertTriangle, 
  Archive,
  TrendingUp,
  Tags,
  Truck,
  UserCheck
} from 'lucide-react'

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await dashboardService.getSummary()
        setSummary(data)
      } catch (error) {
        console.error('Failed to fetch dashboard summary:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSummary()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!summary) {
    return (
      <div className="text-center text-gray-500">
        Failed to load dashboard data
      </div>
    )
  }

  const statCards = [
    {
      title: 'Total Devices',
      value: summary.totalDevices,
      icon: Package,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive' as const
    },
    {
      title: 'Assigned Devices',
      value: summary.assignedDevices,
      icon: UserCheck,
      color: 'bg-green-500',
      change: '+8%',
      changeType: 'positive' as const
    },
    {
      title: 'In Stock',
      value: summary.inStockDevices,
      icon: CheckCircle,
      color: 'bg-yellow-500',
      change: '-2%',
      changeType: 'negative' as const
    },
    {
      title: 'Faulty Devices',
      value: summary.faultyDevices,
      icon: AlertTriangle,
      color: 'bg-red-500',
      change: '+3%',
      changeType: 'negative' as const
    },
  ]

  const categoryData = Object.entries(summary.devicesByCategory).map(([name, count]) => ({
    name,
    count,
    percentage: Math.round((count / summary.totalDevices) * 100)
  }))

  const statusData = Object.entries(summary.devicesByStatus).map(([status, count]) => ({
    status: status.replace('_', ' '),
    count,
    color: status === 'ASSIGNED' ? 'bg-green-100 text-green-800' :
           status === 'IN_STOCK' ? 'bg-yellow-100 text-yellow-800' :
           status === 'FAULTY' ? 'bg-red-100 text-red-800' :
           'bg-gray-100 text-gray-800'
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of your computer inventory</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.title} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className={`h-4 w-4 mr-1 ${
                    stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                  }`} />
                  <span className={`text-sm ${
                    stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.change} from last month
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-full ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Devices by Category */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Devices by Category</h2>
          <div className="space-y-3">
            {categoryData.map((category) => (
              <div key={category.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <Tags className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div 
                      className="bg-primary-600 h-2 rounded-full" 
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">{category.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Devices by Status */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Device Status Distribution</h2>
          <div className="space-y-3">
            {statusData.map((status) => (
              <div key={status.status} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 capitalize">{status.status}</span>
                <div className="flex items-center">
                  <span className={`badge ${status.color} mr-3`}>{status.count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full" 
                      style={{ width: `${(status.count / summary.totalDevices) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full mr-4">
              <Tags className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Categories</p>
              <p className="text-xl font-bold text-gray-900">{summary.totalCategories}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full mr-4">
              <Truck className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
              <p className="text-xl font-bold text-gray-900">{summary.totalSuppliers}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-full mr-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-xl font-bold text-gray-900">{summary.totalUsers}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
