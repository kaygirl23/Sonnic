import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import Canvas from '../components/Canvas'
import ComponentLibrary from '../components/ComponentLibrary'
import PropertiesPanel from '../components/PropertiesPanel'
import Toolbar from '../components/Toolbar'

const Builder: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>()
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Toolbar projectId={projectId} />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Component Library */}
        <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
          <ComponentLibrary onComponentSelect={setSelectedComponent} />
        </div>

        {/* Main Canvas */}
        <div className="flex-1 overflow-auto">
          <Canvas projectId={projectId} />
        </div>

        {/* Right Sidebar - Properties */}
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
          {selectedComponent ? (
            <PropertiesPanel componentId={selectedComponent} />
          ) : (
            <div className="p-4 text-gray-500 text-center">
              Select a component to edit properties
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Builder
