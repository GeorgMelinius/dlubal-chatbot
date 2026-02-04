import { Plus, Search, FolderOpen, MessageSquare, ChevronDown, ChevronRight, MoreVertical } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Tabs } from '@/components/ui/Tabs'
import { ConversationItem } from './ConversationItem'
import { useChatStore } from '@/store/chatStore'
import { useUIStore } from '@/store/uiStore'
import { groupByDate } from '@/utils/helpers'

// Mock projects data
const projects = [
  { id: '1', name: 'Most pres Litavku', icon: FolderOpen },
  { id: '2', name: 'Lidl Holesovice', icon: FolderOpen },
  { id: '3', name: 'Bytový dům', icon: FolderOpen },
]

export function Sidebar() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('chats')
  const [searchQuery, setSearchQuery] = useState('')
  const [projectsExpanded, setProjectsExpanded] = useState(true)
  const [modelsExpanded, setModelsExpanded] = useState(true)

  const {
    conversations,
    activeConversationId,
    setActiveConversation,
    createConversation,
    deleteConversation
  } = useChatStore()

  const { sidebarOpen, toggleSidebar } = useUIStore()

  const filteredConversations = conversations.filter((conv) =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const groupedConversations = groupByDate(filteredConversations)

  const handleNewChat = () => {
    createConversation()
  }

  const tabs = [
    { id: 'files', label: 'Files', icon: <FolderOpen size={14} /> },
    { id: 'chats', label: 'Chats', icon: <MessageSquare size={14} /> },
  ]

  if (!sidebarOpen) {
    return (
      <aside
        className="w-12 flex flex-col items-center py-2 border-r"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <button
          onClick={toggleSidebar}
          className="p-2 rounded hover:bg-[var(--color-surface-alt)] transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ChevronRight size={18} />
        </button>
        <button
          onClick={handleNewChat}
          className="mt-2 p-2 rounded transition-colors"
          style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
        >
          <Plus size={18} />
        </button>
      </aside>
    )
  }

  return (
    <aside
      className="w-56 flex flex-col border-r"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Tabs Header */}
      <div
        className="flex items-center justify-between px-2 py-1 border-b"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant="secondary"
        />
        <button
          className="p-1 rounded hover:bg-[var(--color-surface-alt)] transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <FolderOpen size={16} />
        </button>
      </div>

      {activeTab === 'chats' ? (
        <>
          {/* Projects Section */}
          <div className="border-b" style={{ borderColor: 'var(--color-border)' }}>
            <button
              onClick={() => setProjectsExpanded(!projectsExpanded)}
              className="w-full flex items-center justify-between px-3 py-2 hover:bg-[var(--color-surface-alt)] transition-colors"
            >
              <div className="flex items-center gap-2">
                {projectsExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <span className="text-xs font-semibold uppercase" style={{ color: 'var(--color-text-secondary)' }}>
                  Projects
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="p-0.5 rounded hover:bg-[var(--color-border)] transition-colors"
                >
                  <Plus size={14} style={{ color: 'var(--color-text-secondary)' }} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="p-0.5 rounded hover:bg-[var(--color-border)] transition-colors"
                >
                  <MoreVertical size={14} style={{ color: 'var(--color-text-secondary)' }} />
                </button>
              </div>
            </button>

            {projectsExpanded && (
              <div className="pb-2">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    className="w-full flex items-center gap-2 px-4 py-1.5 text-sm hover:bg-[var(--color-surface-alt)] transition-colors"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    <FolderOpen size={14} style={{ color: 'var(--color-text-secondary)' }} />
                    <span className="truncate">{project.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Models/Chats Section */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <button
              onClick={() => setModelsExpanded(!modelsExpanded)}
              className="w-full flex items-center justify-between px-3 py-2 hover:bg-[var(--color-surface-alt)] transition-colors"
            >
              <div className="flex items-center gap-2">
                {modelsExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <span className="text-xs font-semibold uppercase" style={{ color: 'var(--color-text-secondary)' }}>
                  Chats
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); handleNewChat(); }}
                  className="p-0.5 rounded hover:bg-[var(--color-border)] transition-colors"
                >
                  <Plus size={14} style={{ color: 'var(--color-text-secondary)' }} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="p-0.5 rounded hover:bg-[var(--color-border)] transition-colors"
                >
                  <MoreVertical size={14} style={{ color: 'var(--color-text-secondary)' }} />
                </button>
              </div>
            </button>

            {modelsExpanded && (
              <div className="flex-1 overflow-y-auto px-1">
                {/* Search */}
                <div className="px-2 py-2">
                  <div className="relative">
                    <Search
                      size={14}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2"
                      style={{ color: 'var(--color-text-light)' }}
                    />
                    <input
                      type="text"
                      placeholder={t('sidebar.search')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 text-xs border rounded focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]"
                      style={{
                        backgroundColor: 'var(--color-background)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text-primary)',
                      }}
                    />
                  </div>
                </div>

                {/* Conversations List */}
                {Object.entries(groupedConversations).map(([dateLabel, convs]) => (
                  <div key={dateLabel} className="mb-2">
                    <p
                      className="px-3 py-1 text-[10px] font-medium uppercase"
                      style={{ color: 'var(--color-text-light)' }}
                    >
                      {dateLabel}
                    </p>
                    {convs.map((conversation) => (
                      <ConversationItem
                        key={conversation.id}
                        conversation={conversation}
                        isActive={conversation.id === activeConversationId}
                        onClick={() => setActiveConversation(conversation.id)}
                        onDelete={() => deleteConversation(conversation.id)}
                      />
                    ))}
                  </div>
                ))}

                {filteredConversations.length === 0 && (
                  <p
                    className="text-xs text-center py-6"
                    style={{ color: 'var(--color-text-light)' }}
                  >
                    {t('chat.noConversations')}
                  </p>
                )}
              </div>
            )}
          </div>
        </>
      ) : (
        /* Files Tab Content */
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>
            No files yet
          </p>
        </div>
      )}
    </aside>
  )
}
