import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { FiSave } from 'react-icons/fi'
import toast from 'react-hot-toast'

const Settings = () => {
  const { user, preferences, updatePreferences } = useUser()
  const [formData, setFormData] = useState({
    theme: preferences?.theme || 'auto',
    notifications: preferences?.notifications !== false,
    emailUpdates: preferences?.emailUpdates !== false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updatePreferences(formData)
      toast.success('Settings updated successfully!')
    } catch (error) {
      toast.error('Failed to update settings')
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 py-12">
      <div className="container-epic max-w-2xl">
        <h1 className="text-4xl font-bold mb-8">Settings</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Profile Section */}
          <div className="card-epic">
            <h2 className="text-2xl font-bold mb-6">Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={user?.name || ''}
                  disabled
                  className="input-epic opacity-50 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="input-epic opacity-50 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="card-epic">
            <h2 className="text-2xl font-bold mb-6">Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Theme</label>
                <select
                  name="theme"
                  value={formData.theme}
                  onChange={handleChange}
                  className="input-epic"
                >
                  <option value="auto">Auto (System)</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="notifications"
                  name="notifications"
                  checked={formData.notifications}
                  onChange={handleChange}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="notifications" className="text-sm font-medium cursor-pointer">
                  Enable notifications
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="emailUpdates"
                  name="emailUpdates"
                  checked={formData.emailUpdates}
                  onChange={handleChange}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="emailUpdates" className="text-sm font-medium cursor-pointer">
                  Receive email updates
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-epic-primary w-full flex items-center justify-center gap-2"
          >
            <FiSave className="w-5 h-5" />
            Save Settings
          </button>
        </form>
      </div>
    </div>
  )
}

export default Settings
