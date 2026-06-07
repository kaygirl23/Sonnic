import React from 'react'
import { FiSave, FiDownload, FiShare2, FiMenu } from 'react-icons/fi'

interface ToolbarProps {
  projectId?: string
}

const Toolbar: React.FC<ToolbarProps> = ({ projectId }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-gray-900">Project #{projectId}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button
          title="Save"
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <FiSave size={20} className="text-gray-700" />
        </button>

        <button
          title="Download"
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <FiDownload size={20} className="text-gray-700" />
        </button>

        <button
          title="Share"
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <FiShare2 size={20} className="text-gray-700" />
        </button>

        <button
          title="Deploy"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Deploy
        </button>

        <button
          title="Menu"
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <FiMenu size={20} className="text-gray-700" />
        </button>
      </div>
    </div>
  )
}

export default Toolbar
