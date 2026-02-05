import { useState } from 'react'
import { ChevronDown, ChevronUp, Plus, MoreVertical, Settings } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import type { Source, PredefinedPrompt } from '@/types'

// Mock Materials
const materials = [
  { id: 1, name: 'Steel S | S235', color: '#2196F3' },
  { id: 2, name: 'Steel S | S200', color: '#FF9800' },
]

// Mock Cross-Sections
const crossSections = [
  { id: 1, section: 'HEA 200', material: 'Steel S | S235', materialColor: '#2196F3' },
  { id: 2, section: 'HEA 200', material: 'Steel S | S235', materialColor: '#2196F3' },
  { id: 3, section: 'HEA 240', material: 'Steel S | S235', materialColor: '#2196F3' },
  { id: 4, section: 'IPE 200', material: 'Steel S | S200', materialColor: '#FF9800' },
]

// Mock Supports
const supports = [
  { id: 1, location: '0.000', type: 'Fixed' },
  { id: 2, location: '4.000', type: 'Hinged' },
]

// Cross-section icons
const sectionIcons = ['I', '[', 'T', 'L', '∠', '□', '○', '◇', '⊥', '⊤', ':', '≡']

interface CollapsibleSectionProps {
  title: string
  defaultOpen?: boolean
  children?: React.ReactNode
}

function CollapsibleSection({ title, defaultOpen = false, children }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b" style={{ borderColor: 'var(--color-border)' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
          {title}
        </span>
        {isOpen ? (
          <ChevronUp size={16} style={{ color: 'var(--color-text-secondary)' }} />
        ) : (
          <ChevronDown size={16} style={{ color: 'var(--color-text-secondary)' }} />
        )}
      </button>
      {isOpen && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  )
}

interface RightPanelProps {
  prompts: PredefinedPrompt[]
  sources: Source[]
  onPromptClick: (prompt: string) => void
}

export function RightPanel({}: RightPanelProps) {
  const { rightPanelOpen } = useUIStore()
  const [activeTab, setActiveTab] = useState<'model' | 'api'>('model')

  if (!rightPanelOpen) {
    return null
  }

  return (
    <aside
      className="h-full flex flex-col border-l"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Tabs */}
      <div className="flex border-b" style={{ borderColor: 'var(--color-border)' }}>
        <button
          onClick={() => setActiveTab('model')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'model' ? 'border-b-2' : ''
          }`}
          style={{
            color: activeTab === 'model' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            borderColor: activeTab === 'model' ? 'var(--color-primary)' : 'transparent',
          }}
        >
          Model data
        </button>
        <button
          onClick={() => setActiveTab('api')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'api' ? 'border-b-2' : ''
          }`}
          style={{
            color: activeTab === 'api' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            borderColor: activeTab === 'api' ? 'var(--color-primary)' : 'transparent',
          }}
        >
          API Script
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'model' ? (
          <>
            {/* Basic Data */}
            <CollapsibleSection title="Basic Data" />

            {/* Span Properties */}
            <CollapsibleSection title="Span Properties" />

            {/* Material Properties */}
            <CollapsibleSection title="Material Properties" defaultOpen>
              <div className="space-y-3">
                <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  Materials
                </p>
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ color: 'var(--color-text-secondary)' }}>
                      <th className="text-left pb-2 font-normal">No.</th>
                      <th className="text-left pb-2 font-normal">Section</th>
                      <th className="pb-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {materials.map((mat) => (
                      <tr key={mat.id}>
                        <td className="py-1.5 pr-2">{mat.id}</td>
                        <td className="py-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3 h-3 rounded-sm"
                              style={{ backgroundColor: mat.color }}
                            />
                            <select
                              className="flex-1 text-xs border rounded px-2 py-1.5"
                              style={{ borderColor: 'var(--color-border)' }}
                              defaultValue={mat.name}
                            >
                              <option>{mat.name}</option>
                            </select>
                          </div>
                        </td>
                        <td className="py-1.5 pl-2">
                          <div className="flex items-center gap-1">
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <Settings size={12} />
                            </button>
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <MoreVertical size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td className="py-1.5">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Plus size={14} style={{ color: 'var(--color-text-secondary)' }} />
                        </button>
                      </td>
                      <td></td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CollapsibleSection>

            {/* Cross-Section Properties */}
            <CollapsibleSection title="Cross-Section Properties" defaultOpen>
              <div className="space-y-3">
                <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  Cross-Sections
                </p>

                {/* Section Type Icons */}
                <div className="flex flex-wrap gap-1">
                  {sectionIcons.map((icon, i) => (
                    <button
                      key={i}
                      className={`w-7 h-7 flex items-center justify-center text-xs border rounded transition-colors ${
                        i === 0 ? 'bg-[var(--color-primary)] text-white' : 'hover:bg-gray-100'
                      }`}
                      style={{ borderColor: i === 0 ? 'var(--color-primary)' : 'var(--color-border)' }}
                    >
                      {icon}
                    </button>
                  ))}
                </div>

                {/* Sections Table */}
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ color: 'var(--color-text-secondary)' }}>
                      <th className="text-left pb-2 font-normal">No.</th>
                      <th className="text-left pb-2 font-normal">Section</th>
                      <th className="text-left pb-2 font-normal">Material</th>
                      <th className="pb-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {crossSections.map((cs) => (
                      <tr key={cs.id}>
                        <td className="py-1.5 pr-2">{cs.id}</td>
                        <td className="py-1.5 pr-2">
                          <div className="flex items-center gap-1">
                            <span className="font-mono">I</span>
                            <select
                              className="text-xs border rounded px-2 py-1.5"
                              style={{ borderColor: 'var(--color-border)' }}
                              defaultValue={cs.section}
                            >
                              <option>{cs.section}</option>
                            </select>
                          </div>
                        </td>
                        <td className="py-1.5 pr-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3 h-3 rounded-sm flex-shrink-0"
                              style={{ backgroundColor: cs.materialColor }}
                            />
                            <select
                              className="text-xs border rounded px-2 py-1.5"
                              style={{ borderColor: 'var(--color-border)' }}
                              defaultValue={cs.material}
                            >
                              <option>{cs.material}</option>
                            </select>
                          </div>
                        </td>
                        <td className="py-1.5">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <MoreVertical size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td className="py-1.5">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Plus size={14} style={{ color: 'var(--color-text-secondary)' }} />
                        </button>
                      </td>
                      <td></td>
                      <td></td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CollapsibleSection>

            {/* Span Properties (repeated for supports) */}
            <CollapsibleSection title="Span Properties" />

            {/* Support Properties */}
            <CollapsibleSection title="Support Properties" defaultOpen>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ color: 'var(--color-text-secondary)' }}>
                    <th className="text-left pb-2 font-normal">No.</th>
                    <th className="text-left pb-2 font-normal">Location [m]</th>
                    <th className="text-left pb-2 font-normal">Support</th>
                    <th className="pb-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {supports.map((sup) => (
                    <tr key={sup.id}>
                      <td className="py-1.5 pr-2">{sup.id}</td>
                      <td className="py-1.5 pr-2">
                        <input
                          type="text"
                          defaultValue={sup.location}
                          className="w-16 text-xs border rounded px-2 py-1.5 text-right"
                          style={{ borderColor: 'var(--color-border)' }}
                        />
                      </td>
                      <td className="py-1.5 pr-2">
                        <select
                          className="text-xs border rounded px-2 py-1.5"
                          style={{ borderColor: 'var(--color-border)' }}
                          defaultValue={sup.type}
                        >
                          <option>Fixed</option>
                          <option>Hinged</option>
                          <option>Roller</option>
                        </select>
                      </td>
                      <td className="py-1.5">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <MoreVertical size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CollapsibleSection>
          </>
        ) : (
          /* API Script Tab */
          <div className="p-4">
            <pre
              className="text-xs p-4 rounded-lg overflow-x-auto"
              style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-primary)' }}
            >
{`// API Script Example
const model = new Model();

model.addMaterial({
  name: "Steel S235",
  type: "STEEL"
});

model.addCrossSection({
  name: "HEA 200",
  material: "Steel S235"
});

model.calculate();`}
            </pre>
          </div>
        )}
      </div>
    </aside>
  )
}
