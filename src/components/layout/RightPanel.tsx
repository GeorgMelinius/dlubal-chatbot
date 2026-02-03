import { ChevronRight, Sparkles, FileText, ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUIStore } from '@/store/uiStore'
import type { Source, PredefinedPrompt } from '@/types'

interface RightPanelProps {
  prompts: PredefinedPrompt[]
  sources: Source[]
  onPromptClick: (prompt: string) => void
}

export function RightPanel({ prompts, sources, onPromptClick }: RightPanelProps) {
  const { t } = useTranslation()
  const { rightPanelOpen, toggleRightPanel } = useUIStore()

  if (!rightPanelOpen) {
    return (
      <aside
        className="w-12 flex flex-col items-center py-4 border-l"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <button
          onClick={toggleRightPanel}
          className="p-2 rounded-lg hover:opacity-80 transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ChevronRight size={20} className="rotate-180" />
        </button>
      </aside>
    )
  }

  return (
    <aside
      className="w-80 flex flex-col border-l"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Header */}
      <div
        className="p-4 flex items-center justify-between border-b"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center gap-2">
          <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
          <h2 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {t('rightPanel.prompts')}
          </h2>
        </div>
        <button
          onClick={toggleRightPanel}
          className="p-1.5 rounded-lg hover:opacity-80 transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Prompts Section */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {prompts.map((prompt) => (
          <button
            key={prompt.id}
            onClick={() => onPromptClick(prompt.text)}
            className="w-full text-left p-3 rounded-xl border transition-all hover:scale-[1.02] hover:shadow-sm"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-background)',
              color: 'var(--color-text-primary)',
            }}
          >
            <p className="text-sm leading-relaxed">{prompt.text}</p>
          </button>
        ))}
      </div>

      {/* Sources Section */}
      <div
        className="border-t"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <FileText size={18} style={{ color: 'var(--color-primary)' }} />
            <h2 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {t('rightPanel.sources')}
            </h2>
          </div>

          {sources.length > 0 ? (
            <div className="space-y-2">
              {sources.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 p-2 rounded-lg hover:opacity-80 transition-colors"
                  style={{ backgroundColor: 'var(--color-background)' }}
                >
                  <ExternalLink
                    size={14}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: 'var(--color-primary)' }}
                  />
                  <div className="min-w-0">
                    <p
                      className="text-sm font-medium truncate"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      {source.title}
                    </p>
                    <p
                      className="text-xs truncate"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      {source.type}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p
              className="text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('rightPanel.noSources')}
            </p>
          )}
        </div>
      </div>
    </aside>
  )
}
