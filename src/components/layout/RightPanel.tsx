import { useState } from 'react'
import { ChevronLeft, ChevronDown, ChevronRight, Database, BarChart3, Settings2, Maximize2, Grid3X3 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Tabs } from '@/components/ui/Tabs'
import { useUIStore } from '@/store/uiStore'
import type { Source, PredefinedPrompt } from '@/types'

interface RightPanelProps {
  prompts: PredefinedPrompt[]
  sources: Source[]
  onPromptClick: (prompt: string) => void
}

interface CollapsibleSectionProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

function CollapsibleSection({ title, defaultOpen = true, children }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b" style={{ borderColor: 'var(--color-border)' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-[var(--color-surface-alt)] transition-colors"
      >
        <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          {title}
        </span>
        {isOpen ? (
          <ChevronDown size={14} style={{ color: 'var(--color-text-light)' }} />
        ) : (
          <ChevronRight size={14} style={{ color: 'var(--color-text-light)' }} />
        )}
      </button>
      {isOpen && <div className="px-3 pb-3">{children}</div>}
    </div>
  )
}

export function RightPanel({ prompts, sources, onPromptClick }: RightPanelProps) {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('data')
  const { rightPanelOpen, toggleRightPanel } = useUIStore()

  const tabs = [
    { id: 'data', label: 'Model Data', icon: <Database size={14} /> },
    { id: 'results', label: 'Results', icon: <BarChart3 size={14} /> },
  ]

  if (!rightPanelOpen) {
    return (
      <aside
        className="w-10 flex flex-col items-center py-2 border-l"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <button
          onClick={toggleRightPanel}
          className="p-1.5 rounded hover:bg-[var(--color-surface-alt)] transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ChevronLeft size={16} />
        </button>
      </aside>
    )
  }

  return (
    <aside
      className="w-72 flex flex-col border-l"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Header with Model Name */}
      <div
        className="flex items-center justify-between px-3 py-2 border-b"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded flex items-center justify-center"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <Settings2 size={12} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Chat Settings
            </p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-light)' }}>
              Configuration
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1 rounded hover:bg-[var(--color-surface-alt)]">
            <Grid3X3 size={14} style={{ color: 'var(--color-text-light)' }} />
          </button>
          <button className="p-1 rounded hover:bg-[var(--color-surface-alt)]">
            <Maximize2 size={14} style={{ color: 'var(--color-text-light)' }} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b" style={{ borderColor: 'var(--color-border)' }}>
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant="secondary"
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'data' ? (
          <>
            {/* Basic Data */}
            <CollapsibleSection title="Basic Data" defaultOpen={false}>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>
                No data available
              </p>
            </CollapsibleSection>

            {/* Prompts Section */}
            <CollapsibleSection title="Quick Prompts">
              <div className="space-y-1.5">
                {prompts.slice(0, 4).map((prompt) => (
                  <button
                    key={prompt.id}
                    onClick={() => onPromptClick(prompt.text)}
                    className="w-full text-left px-2.5 py-2 rounded border text-xs transition-colors hover:bg-[var(--color-background)]"
                    style={{
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {prompt.text}
                  </button>
                ))}
              </div>
            </CollapsibleSection>

            {/* Sources Section */}
            <CollapsibleSection title="Sources">
              {sources.length > 0 ? (
                <div className="space-y-1.5">
                  {sources.map((source) => (
                    <a
                      key={source.id}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-2.5 py-2 rounded border text-xs transition-colors hover:bg-[var(--color-background)]"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <span
                        className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-medium"
                        style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
                      >
                        {source.type.charAt(0).toUpperCase()}
                      </span>
                      <span className="truncate" style={{ color: 'var(--color-text-primary)' }}>
                        {source.title}
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>
                  {t('rightPanel.noSources')}
                </p>
              )}
            </CollapsibleSection>

            {/* Settings Section */}
            <CollapsibleSection title="Chat Settings" defaultOpen={false}>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Language</span>
                  <span className="text-xs font-medium" style={{ color: 'var(--color-text-primary)' }}>German</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Model</span>
                  <span className="text-xs font-medium" style={{ color: 'var(--color-text-primary)' }}>GPT-4</span>
                </div>
              </div>
            </CollapsibleSection>
          </>
        ) : (
          /* Results Tab */
          <div className="p-4">
            <p className="text-xs text-center" style={{ color: 'var(--color-text-light)' }}>
              No results available yet
            </p>
          </div>
        )}
      </div>
    </aside>
  )
}
