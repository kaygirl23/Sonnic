import React from 'react'

const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Settings</h1>

      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Your Name"
              />
            </div>
          </div>
        </div>

        <hr />

        <div>
          <h2 className="text-xl font-semibold mb-4">Integrations</h2>
          <p className="text-gray-600 mb-4">Connect your favorite services</p>
          <div className="space-y-2">
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-left px-4 py-2 rounded-lg transition">
              Connect Stripe
            </button>
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-left px-4 py-2 rounded-lg transition">
              Connect Firebase
            </button>
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-left px-4 py-2 rounded-lg transition">
              Connect AWS
            </button>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Save Changes
          </button>
          <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
