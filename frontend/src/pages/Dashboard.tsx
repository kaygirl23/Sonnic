import React from 'react'
import { Link } from 'react-router-dom'
import { FiPlus, FiArrowRight } from 'react-icons/fi'

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Welcome to Sonnic</h1>
          <p className="text-gray-600 mt-2">Create beautiful web and mobile apps without code</p>
        </div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          <FiPlus size={20} />
          New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-2">🎨 Drag & Drop Builder</h3>
          <p className="text-gray-600">Build your app with intuitive drag-and-drop components</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-2">📱 Multi-Platform</h3>
          <p className="text-gray-600">Create web and mobile apps from a single platform</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-2">🚀 One-Click Deploy</h3>
          <p className="text-gray-600">Deploy your app instantly with a single click</p>
        </div>
      </div>

      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
      >
        View All Projects
        <FiArrowRight size={16} />
      </Link>
    </div>
  )
}

export default Dashboard
