import { useState } from 'react'
import { ChevronLeft, Sparkles, BookOpen, ExternalLink, X, Check } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import type { Source, PredefinedPrompt } from '@/types'

// Categories with colors
const categories = [
  { id: 'steel', label: 'Steel', color: '#4A90D9' },
  { id: 'concrete', label: 'Concrete', color: '#7B8794' },
  { id: 'timber', label: 'Timber', color: '#8B6914' },
  { id: 'aluminum', label: 'Aluminum', color: '#9CA3AF' },
  { id: 'masonry', label: 'Masonry', color: '#C4846C' },
]

// Prompts with multiple categories
const allPrompts = [
  {
    id: 's1',
    text: 'Create a continuous beam with two 4-meter spans, material GL24h, and pinned supports.',
    categories: ['timber'],
  },
  {
    id: 's2',
    text: 'Change the connections of all horizontal beams to pinned. Release My, Mz rotations.',
    categories: ['steel', 'timber'],
  },
  {
    id: 's3',
    text: 'Change point supports to line supports with a width of 300 mm (to simulate masonry).',
    categories: ['masonry', 'concrete'],
  },
  {
    id: 'c1',
    text: 'Design a reinforced concrete slab with a span of 6 meters and 200 mm thickness.',
    categories: ['concrete'],
  },
  {
    id: 'c2',
    text: 'Calculate the required reinforcement for a column with axial load of 500 kN.',
    categories: ['concrete', 'steel'],
  },
  {
    id: 't1',
    text: 'Create a timber roof truss with a span of 12 meters and pitch of 30 degrees.',
    categories: ['timber'],
  },
  {
    id: 'a1',
    text: 'Design an aluminum facade frame with wind load of 1.2 kN/m².',
    categories: ['aluminum'],
  },
  {
    id: 'st1',
    text: 'Create a steel portal frame with 15m span and 6m height.',
    categories: ['steel'],
  },
]

// Model ideas with categories
const modelIdeas = [
  {
    id: 'm1',
    title: 'Timber simply supported beam with uniformly distributed load',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=120&fit=crop',
    categories: ['timber'],
  },
  {
    id: 'm2',
    title: 'Steel portal frame with crane load',
    image: 'https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=200&h=120&fit=crop',
    categories: ['steel'],
  },
  {
    id: 'm3',
    title: 'Reinforced concrete continuous beam',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=120&fit=crop',
    categories: ['concrete'],
  },
  {
    id: 'm4',
    title: 'Mixed steel-timber roof structure',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=120&fit=crop',
    categories: ['steel', 'timber'],
  },
]

// Category Tag Component
function CategoryTag({ categoryId, small = false }: { categoryId: string; small?: boolean }) {
  const category = categories.find(c => c.id === categoryId)
  if (!category) return null

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${small ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs'}`}
      style={{
        backgroundColor: `${category.color}20`,
        color: category.color,
      }}
    >
      {category.label}
    </span>
  )
}

interface RightPanelProps {
  prompts: PredefinedPrompt[]
  sources: Source[]
  onPromptClick: (prompt: string) => void
}

export function RightPanel({ sources, onPromptClick }: RightPanelProps) {
  const { rightPanelOpen, toggleRightPanel } = useUIStore()
  const [activeView, setActiveView] = useState<'inspiration' | 'sources'>('inspiration')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  // Filter prompts and models by selected categories
  const filteredPrompts = selectedCategories.length === 0
    ? allPrompts
    : allPrompts.filter(p => p.categories.some(c => selectedCategories.includes(c)))

  const filteredModels = selectedCategories.length === 0
    ? modelIdeas
    : modelIdeas.filter(m => m.categories.some(c => selectedCategories.includes(c)))

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    )
  }

  if (!rightPanelOpen) {
    return (
      <aside
        className="w-10 flex flex-col items-center py-2 border-l flex-shrink-0"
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
      className="h-full flex flex-col border-l"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* View Toggle */}
      <div className="px-3 py-2 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div
          className="flex rounded-lg p-1"
          style={{ backgroundColor: 'var(--color-surface-alt)' }}
        >
          <button
            onClick={() => setActiveView('inspiration')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors`}
            style={{
              backgroundColor: activeView === 'inspiration' ? 'var(--color-background)' : 'transparent',
              color: activeView === 'inspiration' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              boxShadow: activeView === 'inspiration' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
            }}
          >
            <Sparkles size={14} />
            Inspiration
          </button>
          <button
            onClick={() => setActiveView('sources')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors`}
            style={{
              backgroundColor: activeView === 'sources' ? 'var(--color-background)' : 'transparent',
              color: activeView === 'sources' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              boxShadow: activeView === 'sources' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
            }}
          >
            <BookOpen size={14} />
            Sources
          </button>
        </div>
      </div>

      {activeView === 'inspiration' ? (
        <>
          {/* Category Multi-Select */}
          <div className="px-3 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-xs font-medium mb-2" style={{ color: 'var(--color-text-light)' }}>
              Filter by category
            </p>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((category) => {
                const isSelected = selectedCategories.includes(category.id)
                return (
                  <button
                    key={category.id}
                    onClick={() => toggleCategory(category.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-all"
                    style={{
                      backgroundColor: isSelected ? category.color : 'var(--color-background)',
                      color: isSelected ? 'white' : 'var(--color-text-primary)',
                      border: `1px solid ${isSelected ? category.color : 'var(--color-border)'}`,
                    }}
                  >
                    {isSelected && <Check size={12} />}
                    {category.label}
                    {isSelected && <X size={12} className="ml-0.5" />}
                  </button>
                )
              })}
            </div>
            {selectedCategories.length > 0 && (
              <button
                onClick={() => setSelectedCategories([])}
                className="mt-2 text-xs hover:underline"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Supercharge your model */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
                  <Sparkles size={16} />
                  Supercharge your model
                </h3>
                <button
                  className="text-xs hover:underline"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  More Prompts
                </button>
              </div>

              {/* Prompt Cards - 2 columns */}
              <div className="grid grid-cols-2 gap-3">
                {filteredPrompts.slice(0, 6).map((prompt) => (
                  <button
                    key={prompt.id}
                    onClick={() => onPromptClick(prompt.text)}
                    className="text-left p-3 rounded-lg border text-xs transition-all hover:shadow-md hover:border-[var(--color-primary)] flex flex-col gap-2"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <div className="flex flex-wrap gap-1">
                      {prompt.categories.map(cat => (
                        <CategoryTag key={cat} categoryId={cat} small />
                      ))}
                    </div>
                    <span>{prompt.text}</span>
                  </button>
                ))}
              </div>

              {filteredPrompts.length === 0 && (
                <p className="text-center py-4 text-xs" style={{ color: 'var(--color-text-light)' }}>
                  No prompts match the selected categories
                </p>
              )}
            </div>

            {/* Discover and remix model ideas */}
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                <Sparkles size={16} />
                Discover and remix model ideas
              </h3>

              {/* Model Cards - 2 columns */}
              <div className="grid grid-cols-2 gap-3">
                {filteredModels.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => onPromptClick(`Load model: ${model.title}`)}
                    className="text-left rounded-lg border overflow-hidden transition-all hover:shadow-md hover:border-[var(--color-primary)]"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <div
                      className="h-20 bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${model.image})`,
                        backgroundColor: 'var(--color-surface-alt)',
                      }}
                    />
                    <div className="p-2">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {model.categories.map(cat => (
                          <CategoryTag key={cat} categoryId={cat} small />
                        ))}
                      </div>
                      <p className="text-xs leading-tight" style={{ color: 'var(--color-text-primary)' }}>
                        {model.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {filteredModels.length === 0 && (
                <p className="text-center py-4 text-xs" style={{ color: 'var(--color-text-light)' }}>
                  No models match the selected categories
                </p>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Sources View */
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
            <BookOpen size={16} />
            References & Sources
          </h3>

          {sources && sources.length > 0 ? (
            <div className="space-y-2">
              {sources.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 px-3 py-2.5 rounded-lg border text-sm transition-all hover:bg-[var(--color-background)] hover:shadow-sm"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <ExternalLink
                    size={14}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: 'var(--color-primary)' }}
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className="font-medium truncate"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      {source.title}
                    </p>
                    <p
                      className="text-xs truncate mt-0.5"
                      style={{ color: 'var(--color-text-light)' }}
                    >
                      {source.type}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen size={32} className="mx-auto mb-3" style={{ color: 'var(--color-text-light)' }} />
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                No sources yet
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-light)' }}>
                Sources and references from AI responses will appear here
              </p>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
