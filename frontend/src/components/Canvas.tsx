import React from 'react'

interface CanvasProps {
  projectId?: string
}

const Canvas: React.FC<CanvasProps> = ({ projectId }) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 p-8 overflow-auto">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg min-h-96 p-8 border-2 border-dashed border-gray-300">
          <div className="text-center text-gray-500">
            <p className="text-lg font-semibold mb-2">Canvas Area</p>
            <p className="text-sm">Drag components here to build your app</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Canvas
