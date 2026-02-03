import { Plus, Search, Settings, ChevronLeft } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui'
import { ConversationItem } from './ConversationItem'
import { useChatStore } from '@/store/chatStore'
import { useUIStore } from '@/store/uiStore'
import { groupByDate } from '@/utils/helpers'

export function Sidebar() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState('')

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

  if (!sidebarOpen) {
    return (
      <aside
        className="w-12 flex flex-col items-center py-4 border-r"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:opacity-80 transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ChevronLeft size={20} className="rotate-180" />
        </button>
        <button
          onClick={handleNewChat}
          className="mt-4 p-2 rounded-lg hover:opacity-80 transition-colors"
          style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
        >
          <Plus size={20} />
        </button>
      </aside>
    )
  }

  return (
    <aside
      className="w-72 flex flex-col border-r"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <h2 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          {t('sidebar.conversations')}
        </h2>
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:opacity-80 transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="px-4 pb-4">
        <Button onClick={handleNewChat} className="w-full gap-2">
          <Plus size={18} />
          {t('chat.newChat')}
        </Button>
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--color-text-secondary)' }}
          />
          <input
            type="text"
            placeholder={t('sidebar.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2"
            style={{
              backgroundColor: 'var(--color-background)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto px-2">
        {Object.entries(groupedConversations).map(([dateLabel, convs]) => (
          <div key={dateLabel} className="mb-4">
            <p
              className="px-2 py-1 text-xs font-medium uppercase"
              style={{ color: 'var(--color-text-secondary)' }}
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
            className="text-sm text-center py-8"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {t('chat.noConversations')}
          </p>
        )}
      </div>

      {/* Footer */}
      <div
        className="p-4 border-t"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <button
          className="flex items-center gap-2 w-full p-2 rounded-lg hover:opacity-80 transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <Settings size={18} />
          <span className="text-sm">{t('settings.theme')}</span>
        </button>
      </div>
    </aside>
  )
}
