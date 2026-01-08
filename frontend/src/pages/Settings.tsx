import { Settings as SettingsIcon, Database, Bell, Shield, Palette } from 'lucide-react'

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Configure system preferences and settings</p>
      </div>

      <div className="card p-6">
        <div className="space-y-6">
          {/* General Settings */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">General Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="label">System Name</label>
                  <p className="text-sm text-gray-500">Display name for this inventory system</p>
                </div>
                <input
                  type="text"
                  defaultValue="Computer Inventory System"
                  className="input w-64"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="label">Default Currency</label>
                  <p className="text-sm text-gray-500">Currency for financial reports</p>
                </div>
                <select className="input w-32">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="label">Date Format</label>
                  <p className="text-sm text-gray-500">Preferred date display format</p>
                </div>
                <select className="input w-40">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Bell className="h-4 w-4 mr-2 text-gray-600" />
                  <div>
                    <label className="label">Email Notifications</label>
                    <p className="text-sm text-gray-500">Receive email alerts for important events</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="label">Low Stock Alerts</label>
                  <p className="text-sm text-gray-500">Alert when device stock is below threshold</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    defaultValue="5"
                    min="1"
                    className="input w-20"
                  />
                  <span className="text-sm text-gray-500">devices</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="label">Warranty Expiry Alerts</label>
                  <p className="text-sm text-gray-500">Notify before warranty expires</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    defaultValue="30"
                    min="1"
                    className="input w-20"
                  />
                  <span className="text-sm text-gray-500">days before</span>
                </div>
              </div>
            </div>
          </div>

          {/* Database Settings */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Database</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Database className="h-4 w-4 mr-2 text-gray-600" />
                  <div>
                    <label className="label">Backup Frequency</label>
                    <p className="text-sm text-gray-500">Automatic database backup schedule</p>
                  </div>
                </div>
                <select className="input w-40">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Never</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="label">Data Retention</label>
                  <p className="text-sm text-gray-500">How long to keep historical data</p>
                </div>
                <select className="input w-40">
                  <option>1 Year</option>
                  <option>2 Years</option>
                  <option>5 Years</option>
                  <option>Forever</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Security</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Shield className="h-4 w-4 mr-2 text-gray-600" />
                  <div>
                    <label className="label">Session Timeout</label>
                    <p className="text-sm text-gray-500">Auto-logout after inactivity</p>
                  </div>
                </div>
                <select className="input w-40">
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>4 hours</option>
                  <option>Never</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Appearance</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Palette className="h-4 w-4 mr-2 text-gray-600" />
                  <div>
                    <label className="label">Theme</label>
                    <p className="text-sm text-gray-500">Choose your preferred theme</p>
                  </div>
                </div>
                <select className="input w-40">
                  <option>Light</option>
                  <option>Dark</option>
                  <option>System</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button className="btn btn-secondary">
              Reset to Defaults
            </button>
            <button className="btn btn-primary">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
