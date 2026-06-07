import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { FiHome, FiFolder, FiSettings, FiLogOut } from 'react-icons/fi'

const Layout: React.FC = () => {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white overflow-y-auto">
        <div className="p-6">
          <h1 className="text-2xl font-bold">🎵 Sonnic</h1>
          <p className="text-gray-400 text-sm mt-1">No-Code App Builder</p>
        </div>

        <nav className="mt-8 space-y-2 px-4">
          <Link
            to="/"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive('/') ? 'bg-blue-600' : 'hover:bg-gray-800'
            }`}
          >
            <FiHome size={20} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/projects"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive('/projects') ? 'bg-blue-600' : 'hover:bg-gray-800'
            }`}
          >
            <FiFolder size={20} />
            <span>Projects</span>
          </Link>

          <Link
            to="/settings"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive('/settings') ? 'bg-blue-600' : 'hover:bg-gray-800'
            }`}
          >
            <FiSettings size={20} />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition text-gray-400 hover:text-white">
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout
