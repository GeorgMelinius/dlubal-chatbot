import { useState } from 'react'
import { FileText, MoreVertical } from 'lucide-react'

// Mock Projects data
const mockProjects = [
  { id: 'p1', name: 'Most pres Litavku', color: '#F5A623' },
  { id: 'p2', name: 'Lidl Holesovice', color: '#F5A623' },
  { id: 'p3', name: 'Bytový dům', color: '#F5A623' },
  { id: 'p4', name: 'Parkovací dům Brno', color: '#F5A623' },
  { id: 'p5', name: 'Horská chata Snezka', color: '#F5A623' },
  { id: 'p6', name: 'Rozhledna Kralovka', color: '#F5A623' },
  { id: 'p7', name: 'Pergola s fotovoltaikou', color: '#F5A623' },
]

// Mock Models data
const mockModels = [
  { id: 'm1', name: 'Nosne sloupy', color: '#4CAF50' },
  { id: 'm2', name: 'Ocelovy ram', color: '#4CAF50' },
  { id: 'm3', name: 'Stropni nosniky', color: '#4CAF50' },
  { id: 'm4', name: 'Timber Beam 01', color: '#F5A623' },
  { id: 'm5', name: 'Kotveni stroju', color: '#4CAF50' },
  { id: 'm6', name: 'Most přes Litavku', color: '#4CAF50' },
]

interface NavItemProps {
  label: string
  onClick?: () => void
  bold?: boolean
}

function NavItem({ label, onClick, bold }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-1.5 text-sm hover:bg-[var(--color-sidebar-hover)] transition-colors ${bold ? 'font-semibold' : ''}`}
      style={{ color: 'var(--color-text-white)' }}
    >
      {label}
    </button>
  )
}

interface ListItemProps {
  name: string
  color: string
  isActive?: boolean
  onClick?: () => void
}

function ListItem({ name, color, isActive, onClick }: ListItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-4 py-1.5 text-sm transition-colors ${
        isActive ? 'bg-[var(--color-sidebar-hover)]' : 'hover:bg-[var(--color-sidebar-hover)]'
      }`}
      style={{ color: 'var(--color-text-white)' }}
    >
      <span
        className="w-1 h-4 rounded-sm flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <FileText size={14} className="flex-shrink-0 opacity-70" />
      <span className="truncate">{name}</span>
    </button>
  )
}

export function Sidebar() {
  const [activeProject, setActiveProject] = useState<string>('p2')
  const [activeModel, setActiveModel] = useState<string>('m4')

  return (
    <aside
      className="h-full flex flex-col sidebar-scroll overflow-y-auto"
      style={{ backgroundColor: 'var(--color-sidebar)' }}
    >
      {/* Logo */}
      <div className="px-4 py-4 flex items-center gap-2">
        <div className="text-white font-bold text-xl flex items-center gap-2">
          <span className="text-2xl">D:</span>
          <span>Dlubal Calc</span>
        </div>
        <button className="ml-auto p-1 hover:bg-[var(--color-sidebar-hover)] rounded">
          <FileText size={16} style={{ color: 'var(--color-text-white)' }} />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="mb-4">
        <NavItem label="New Model" bold />
        <NavItem label="New Project" bold />
        <div className="my-2" />
        <NavItem label="3Dviewer" bold />
        <div className="my-2" />
        <NavItem label="Models" bold />
        <NavItem label="Projects" bold />
        <div className="my-2" />
        <NavItem label="Cross Section" bold />
        <div className="pl-4">
          <NavItem label="Templates" />
          <NavItem label="Resources" />
        </div>
      </nav>

      {/* Projects Section */}
      <div className="mb-4">
        <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wide" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Projects
        </div>
        {mockProjects.map((project) => (
          <ListItem
            key={project.id}
            name={project.name}
            color={project.color}
            isActive={project.id === activeProject}
            onClick={() => setActiveProject(project.id)}
          />
        ))}
      </div>

      {/* Models Section */}
      <div className="flex-1">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Models
          </span>
          <button className="p-0.5 hover:bg-[var(--color-sidebar-hover)] rounded">
            <MoreVertical size={14} style={{ color: 'rgba(255,255,255,0.6)' }} />
          </button>
        </div>
        {mockModels.map((model) => (
          <ListItem
            key={model.id}
            name={model.name}
            color={model.color}
            isActive={model.id === activeModel}
            onClick={() => setActiveModel(model.id)}
          />
        ))}
      </div>

      {/* User Profile */}
      <div className="border-t border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
          >
            JN
          </div>
          <span className="text-sm" style={{ color: 'var(--color-text-white)' }}>
            Jan Novák
          </span>
        </div>
      </div>
    </aside>
  )
}
