import { MessageSquare, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Conversation } from '@/types'
import { formatDate } from '@/utils/helpers'

interface ConversationItemProps {
  conversation: Conversation
  isActive: boolean
  onClick: () => void
  onDelete: () => void
}

export function ConversationItem({ conversation, isActive, onClick, onDelete }: ConversationItemProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div
      className={`group relative flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${isActive ? 'font-medium' : ''}`}
      style={{
        backgroundColor: isActive ? 'color-mix(in srgb, var(--color-primary) 15%, transparent)' : 'transparent',
        color: isActive ? 'var(--color-primary)' : 'var(--color-text-primary)',
      }}
      onClick={onClick}
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => setShowMenu(false)}
    >
      <MessageSquare size={18} style={{ color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)' }} />

      <div className="flex-1 min-w-0">
        <p className="truncate text-sm">{conversation.title}</p>
        <p className="text-xs truncate" style={{ color: 'var(--color-text-secondary)' }}>
          {formatDate(conversation.updatedAt)}
        </p>
      </div>

      {showMenu && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="p-1 rounded hover:opacity-80 transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
          title="Löschen"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  )
}
