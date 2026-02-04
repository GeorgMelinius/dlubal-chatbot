import { MessageSquare, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Conversation } from '@/types'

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
      className={`group relative flex items-center gap-2 px-3 py-1.5 mx-1 rounded cursor-pointer transition-colors ${isActive ? 'font-medium' : ''}`}
      style={{
        backgroundColor: isActive ? 'var(--color-surface-alt)' : 'transparent',
        color: isActive ? 'var(--color-primary)' : 'var(--color-text-primary)',
      }}
      onClick={onClick}
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => setShowMenu(false)}
    >
      <MessageSquare
        size={14}
        style={{ color: isActive ? 'var(--color-accent)' : 'var(--color-text-light)' }}
        className="flex-shrink-0"
      />

      <span className="truncate text-xs flex-1">{conversation.title}</span>

      {showMenu && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="p-0.5 rounded hover:bg-[var(--color-border)] transition-colors flex-shrink-0"
          style={{ color: 'var(--color-text-light)' }}
          title="Löschen"
        >
          <Trash2 size={12} />
        </button>
      )}
    </div>
  )
}
