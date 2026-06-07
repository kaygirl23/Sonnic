import React from 'react'

interface PropertiesPanelProps {
  componentId: string
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ componentId }) => {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Properties</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Component ID
        </label>
        <input
          type="text"
          value={componentId}
          disabled
          className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Label
        </label>
        <input
          type="text"
          placeholder="Component label"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Visibility
        </label>
        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
          <option>Visible</option>
          <option>Hidden</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Width
        </label>
        <input
          type="text"
          placeholder="100%"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Height
        </label>
        <input
          type="text"
          placeholder="auto"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>
  )
}

export default PropertiesPanel
