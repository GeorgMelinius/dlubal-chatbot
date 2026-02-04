import { Plus, MessageSquare, FolderOpen, Sparkles, Blocks, Code, ChevronDown, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useChatStore } from '@/store/chatStore'

// Dummy chat history titles
const dummyChatHistory = [
  { id: 'dummy-1', title: 'Vorschlag zur Vereinfachung' },
  { id: 'dummy-2', title: 'Zufällige GUID generieren' },
  { id: 'dummy-3', title: 'Rührei im Thermomix' },
  { id: 'dummy-4', title: 'Kaufvertragsanalyse Immobil...' },
  { id: 'dummy-5', title: 'Geburtstagsgratulationen für...' },
  { id: 'dummy-6', title: 'NetGenium Dateiablage SQL...' },
  { id: 'dummy-7', title: 'Michaela Nosková Profil' },
  { id: 'dummy-8', title: 'Antwort geben' },
]

interface NavItemProps {
  icon: React.ReactNode
  label: string
  onClick?: () => void
  isActive?: boolean
}

function NavItem({ icon, label, onClick, isActive }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
        isActive ? 'font-medium' : ''
      }`}
      style={{
        backgroundColor: isActive ? 'var(--color-surface-alt)' : 'transparent',
        color: 'var(--color-text-primary)',
      }}
    >
      <span style={{ color: 'var(--color-text-secondary)' }}>{icon}</span>
      <span>{label}</span>
    </button>
  )
}

interface ChatHistoryItemProps {
  title: string
  isActive?: boolean
  onClick?: () => void
}

function ChatHistoryItem({ title, isActive, onClick }: ChatHistoryItemProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => setShowMenu(false)}
      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-sm transition-colors group ${
        isActive ? 'font-medium' : ''
      }`}
      style={{
        backgroundColor: isActive ? 'var(--color-surface-alt)' : 'transparent',
        color: 'var(--color-text-primary)',
      }}
    >
      <span className="truncate">{title}</span>
      {showMenu && (
        <MoreHorizontal
          size={14}
          className="flex-shrink-0 opacity-50 hover:opacity-100"
          style={{ color: 'var(--color-text-light)' }}
        />
      )}
    </button>
  )
}

export function Sidebar() {
  const { t } = useTranslation()
  const [activeNav, setActiveNav] = useState<string>('chats')
  const [activeChat, setActiveChat] = useState<string>('dummy-1')

  const {
    conversations,
    activeConversationId,
    setActiveConversation,
    createConversation,
  } = useChatStore()

  const handleNewChat = () => {
    createConversation()
  }

  // Combine real conversations with dummy history for display
  const displayChats = conversations.length > 0
    ? conversations.map(c => ({ id: c.id, title: c.title }))
    : dummyChatHistory

  return (
    <aside
      className="h-full flex flex-col border-r"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Mia Branding */}
      <div className="px-4 py-4 flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
          style={{ backgroundColor: 'var(--color-surface-alt)' }}
        >
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face"
            alt="Mia"
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>
          Mia
        </span>
      </div>

      {/* Navigation Menu */}
      <nav className="px-2 space-y-0.5">
        <NavItem
          icon={<Plus size={18} />}
          label={t('sidebar.newChat')}
          onClick={handleNewChat}
        />
        <NavItem
          icon={<MessageSquare size={18} />}
          label={t('sidebar.chats')}
          onClick={() => setActiveNav('chats')}
          isActive={activeNav === 'chats'}
        />
        <NavItem
          icon={<FolderOpen size={18} />}
          label={t('sidebar.projects')}
          onClick={() => setActiveNav('projects')}
          isActive={activeNav === 'projects'}
        />
        <NavItem
          icon={<Sparkles size={18} />}
          label="Ask Dlubal Software"
          onClick={() => setActiveNav('ask')}
          isActive={activeNav === 'ask'}
        />
        <NavItem
          icon={<Blocks size={18} />}
          label={t('sidebar.artifacts')}
          onClick={() => setActiveNav('artifacts')}
          isActive={activeNav === 'artifacts'}
        />
        <NavItem
          icon={<Code size={18} />}
          label="Code"
          onClick={() => setActiveNav('code')}
          isActive={activeNav === 'code'}
        />
      </nav>

      {/* Chat History Section */}
      <div className="flex-1 overflow-hidden flex flex-col mt-4">
        <div className="flex items-center justify-between px-4 py-2">
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--color-text-light)' }}
          >
            {t('sidebar.recents')}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {displayChats.map((chat) => (
            <ChatHistoryItem
              key={chat.id}
              title={chat.title}
              isActive={conversations.length > 0
                ? chat.id === activeConversationId
                : chat.id === activeChat
              }
              onClick={() => {
                if (conversations.length > 0) {
                  setActiveConversation(chat.id)
                } else {
                  setActiveChat(chat.id)
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* User Profile & Settings - Bottom */}
      <div className="border-t px-2 py-2" style={{ borderColor: 'var(--color-border)' }}>
        <button
          className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
          >
            GD
          </div>
          <div className="flex-1 text-left min-w-0">
            <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>
              Georg Dlubal
            </p>
            <p className="text-xs truncate" style={{ color: 'var(--color-accent)' }}>
              Dlubal Software
            </p>
          </div>
          <ChevronDown size={16} style={{ color: 'var(--color-text-light)' }} />
        </button>
      </div>
    </aside>
  )
}
