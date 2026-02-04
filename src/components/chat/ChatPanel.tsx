import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Star, Pencil, FolderPlus, Trash2, Copy, RefreshCw, X } from 'lucide-react'
import { MessageItem } from './MessageItem'
import { ChatInput } from './ChatInput'
import { TypingIndicator } from './TypingIndicator'
import { useChatStore } from '@/store/chatStore'

interface ChatPanelProps {
  onSendMessage: (message: string) => void
}

export function ChatPanel({ onSendMessage }: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const { conversations, activeConversationId, isLoading, deleteConversation } = useChatStore()

  const activeConversation = conversations.find((c) => c.id === activeConversationId)
  const messages = activeConversation?.messages || []
  const chatName = activeConversation?.title || 'New Chat'

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleDelete = () => {
    if (activeConversationId) {
      deleteConversation(activeConversationId)
    }
    setDropdownOpen(false)
  }

  return (
    <section className="flex-1 flex flex-col h-full relative" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Top Bar with Chat Name Dropdown - Left aligned, no border */}
      <div
        className="flex items-center justify-between px-4 py-2 flex-shrink-0"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        {/* Chat Name Dropdown - Left aligned */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
          >
            <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
              {chatName}
            </span>
            <ChevronDown
              size={16}
              style={{ color: 'var(--color-text-light)' }}
              className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div
              className="absolute top-full left-0 mt-1 w-48 rounded-lg shadow-lg border py-1 z-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <DropdownItem icon={<Star size={16} />} label="Star" onClick={() => setDropdownOpen(false)} />
              <DropdownItem icon={<Pencil size={16} />} label="Rename" onClick={() => setDropdownOpen(false)} />
              <DropdownItem icon={<FolderPlus size={16} />} label="Add to project" onClick={() => setDropdownOpen(false)} />
              <div className="my-1 border-t" style={{ borderColor: 'var(--color-border)' }} />
              <DropdownItem
                icon={<Trash2 size={16} />}
                label="Delete"
                onClick={handleDelete}
                danger
              />
            </div>
          )}
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded hover:bg-[var(--color-surface-alt)] transition-colors">
            <Copy size={16} style={{ color: 'var(--color-text-light)' }} />
          </button>
          <button className="p-1.5 rounded hover:bg-[var(--color-surface-alt)] transition-colors">
            <RefreshCw size={16} style={{ color: 'var(--color-text-light)' }} />
          </button>
          <button className="p-1.5 rounded hover:bg-[var(--color-surface-alt)] transition-colors">
            <X size={16} style={{ color: 'var(--color-text-light)' }} />
          </button>
        </div>
      </div>

      {/* Messages Area - Full Height with padding for floating input */}
      <div className="flex-1 overflow-y-auto pb-48">
        <div className="max-w-2xl mx-auto py-8 px-4">
          {messages.length === 0 ? (
            <WelcomeMessage />
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageItem key={message.id} message={message} />
              ))}
            </div>
          )}

          {isLoading && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Floating Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div
          className="max-w-2xl mx-auto rounded-2xl shadow-lg border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <ChatInput onSend={onSendMessage} disabled={isLoading} />
        </div>
      </div>
    </section>
  )
}

interface DropdownItemProps {
  icon: React.ReactNode
  label: string
  onClick: () => void
  danger?: boolean
}

function DropdownItem({ icon, label, onClick, danger }: DropdownItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-[var(--color-surface-alt)] transition-colors"
      style={{ color: danger ? 'var(--color-error, #dc2626)' : 'var(--color-text-primary)' }}
    >
      <span style={{ color: danger ? 'var(--color-error, #dc2626)' : 'var(--color-text-light)' }}>
        {icon}
      </span>
      {label}
    </button>
  )
}

function WelcomeMessage() {
  return (
    <div className="text-center py-16">
      {/* Avatar */}
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div
          className="w-full h-full rounded-full overflow-hidden avatar-ring"
          style={{ backgroundColor: 'var(--color-surface-alt)' }}
        >
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face"
            alt="Mia"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Welcome Text */}
      <h2
        className="text-2xl font-semibold mb-2"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Hi, I'm Mia
      </h2>
      <p
        className="text-base"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        Your Dlubal Software AI Assistant. How can I help you today?
      </p>
    </div>
  )
}

// Add Avatar subcomponent to MessageItem for reuse
MessageItem.Avatar = function Avatar({ size = 'md' }: { size?: 'xs' | 'sm' | 'md' }) {
  const sizes = { xs: 14, sm: 18, md: 24 }
  return (
    <svg width={sizes[size]} height={sizes[size]} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="currentColor" opacity="0.2"/>
      <path d="M12 6L6 9.5L12 13L18 9.5L12 6Z" fill="currentColor"/>
      <path d="M6 14.5L12 18L18 14.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    </svg>
  )
}
