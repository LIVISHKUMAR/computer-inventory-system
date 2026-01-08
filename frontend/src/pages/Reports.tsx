import { useEffect, useState } from 'react'
import { reportService } from '@/services/api'
import { FileText, Download, BarChart3 } from 'lucide-react'

export default function Reports() {
  const [statusSummary, setStatusSummary] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchStatusSummary = async () => {
      try {
        const data = await reportService.getStatusSummary()
        setStatusSummary(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch report data')
      } finally {
        setLoading(false)
      }
    }

    fetchStatusSummary()
  }, [])

  const handleExportCSV = async () => {
    try {
      const blob = await reportService.exportDevicesToCSV()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'devices_export.csv'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export CSV')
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
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600">Generate and export inventory reports</p>
        </div>
        <button 
          onClick={handleExportCSV}
          className="btn btn-primary btn-md"
        >
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {/* Status Summary */}
      <div className="card p-6">
        <div className="flex items-center mb-4">
          <BarChart3 className="h-5 w-5 mr-2 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Device Status Summary</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(statusSummary).map(([status, count]) => (
            <div key={status} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{count}</div>
              <div className="text-sm text-gray-600 capitalize">
                {status.replace('_', ' ').toLowerCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Report Options */}
      <div className="card p-6">
        <div className="flex items-center mb-4">
          <FileText className="h-5 w-5 mr-2 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Available Reports</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium text-gray-900 mb-2">Device Inventory Report</h3>
            <p className="text-sm text-gray-600 mb-3">
              Complete list of all devices with their current status and assignment details
            </p>
            <button className="btn btn-outline btn-sm w-full">
              <Download className="h-4 w-4 mr-2" />
              Generate
            </button>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium text-gray-900 mb-2">Assignment History Report</h3>
            <p className="text-sm text-gray-600 mb-3">
              Historical data of device assignments and status changes over time
            </p>
            <button className="btn btn-outline btn-sm w-full">
              <Download className="h-4 w-4 mr-2" />
              Generate
            </button>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium text-gray-900 mb-2">Category Analysis Report</h3>
            <p className="text-sm text-gray-600 mb-3">
              Breakdown of devices by category with cost analysis and depreciation
            </p>
            <button className="btn btn-outline btn-sm w-full">
              <Download className="h-4 w-4 mr-2" />
              Generate
            </button>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <h3 className="font-medium text-gray-900 mb-2">Supplier Performance Report</h3>
            <p className="text-sm text-gray-600 mb-3">
              Analysis of supplier performance and device reliability by vendor
            </p>
            <button className="btn btn-outline btn-sm w-full">
              <Download className="h-4 w-4 mr-2" />
              Generate
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
