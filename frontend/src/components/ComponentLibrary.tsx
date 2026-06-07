import React from 'react'
import { FiBox, FiType, FiImage, FiButton, FiGrid, FiList } from 'react-icons/fi'

interface ComponentLibraryProps {
  onComponentSelect?: (componentId: string) => void
}

const components = [
  { id: 'button', name: 'Button', icon: FiButton },
  { id: 'text', name: 'Text', icon: FiType },
  { id: 'image', name: 'Image', icon: FiImage },
  { id: 'container', name: 'Container', icon: FiBox },
  { id: 'grid', name: 'Grid', icon: FiGrid },
  { id: 'list', name: 'List', icon: FiList },
]

const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ onComponentSelect }) => {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-900">Components</h2>
      <div className="space-y-2">
        {components.map(({ id, name, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onComponentSelect?.(id)}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition border border-transparent hover:border-blue-200"
            draggable
          >
            <Icon size={18} className="text-blue-600" />
            <span className="font-medium text-gray-700">{name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default ComponentLibrary
