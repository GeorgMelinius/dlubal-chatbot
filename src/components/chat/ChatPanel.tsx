import { useEffect, useRef, useState } from 'react'
import { ChevronDown, X, Paperclip, ArrowDown } from 'lucide-react'
import { MessageItem } from './MessageItem'
import { TypingIndicator } from './TypingIndicator'
import { useChatStore } from '@/store/chatStore'

interface ChatPanelProps {
  onSendMessage: (message: string) => void
}

export function ChatPanel({ onSendMessage }: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [message, setMessage] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const { conversations, activeConversationId, isLoading } = useChatStore()

  const activeConversation = conversations.find((c) => c.id === activeConversationId)
  const messages = activeConversation?.messages || []
  const chatName = activeConversation?.title || 'Chat Timber beam lorem ipsum...'

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim())
      setMessage('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <section className="flex-1 flex flex-col h-full relative" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {chatName}
            <ChevronDown size={16} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
          <X size={18} style={{ color: 'var(--color-text-secondary)' }} />
        </button>
      </div>

      {/* 3D Viewer / Content Area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center p-8">
            {/* 3D Viewer Placeholder */}
            <div
              className="w-full max-w-3xl aspect-video rounded-lg border-2 border-dashed flex items-center justify-center"
              style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
            >
              <div className="text-center">
                <div className="mb-4">
                  <svg width="120" height="80" viewBox="0 0 120 80" fill="none" className="mx-auto">
                    {/* Simplified 3D beam illustration */}
                    <rect x="10" y="30" width="100" height="20" fill="#F5A623" stroke="#1E3A5F" strokeWidth="2"/>
                    <polygon points="10,30 20,20 120,20 110,30" fill="#FFB84D" stroke="#1E3A5F" strokeWidth="2"/>
                    <polygon points="110,30 120,20 120,40 110,50" fill="#E6951F" stroke="#1E3A5F" strokeWidth="2"/>
                    {/* Support triangles */}
                    <polygon points="15,50 25,50 20,60" fill="#4CAF50" stroke="#1E3A5F" strokeWidth="1"/>
                    <polygon points="95,50 105,50 100,60" fill="#4CAF50" stroke="#1E3A5F" strokeWidth="1"/>
                  </svg>
                </div>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  3D Model Viewer
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto py-6 px-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <MessageItem key={msg.id} message={msg} />
              ))}
            </div>
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Zoom Control (when showing 3D) */}
      {messages.length === 0 && (
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
          <input
            type="range"
            min="10"
            max="200"
            defaultValue="100"
            className="w-32"
          />
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>100%</span>
        </div>
      )}

      {/* Chat Input */}
      <div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4"
      >
        <div
          className="rounded-xl shadow-lg border overflow-hidden"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        >
          {/* Input Area */}
          <div className="px-4 py-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ready to design. What should we change first?"
              rows={1}
              className="w-full bg-transparent border-none focus:outline-none text-sm resize-none"
              style={{ color: 'var(--color-text-primary)' }}
            />
          </div>

          {/* Bottom Bar */}
          <div
            className="flex items-center justify-between px-3 py-2 border-t"
            style={{ borderColor: 'var(--color-border-light)' }}
          >
            {/* Left Icons */}
            <div className="flex items-center gap-1">
              <button
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Paperclip size={18} />
              </button>
              <button
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <ArrowDown size={18} />
              </button>
            </div>

            {/* Right Buttons */}
            <div className="flex items-center gap-2">
              <button
                className="px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors hover:bg-gray-50"
                style={{
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                }}
              >
                Calculate
              </button>
              <button
                onClick={handleSend}
                disabled={isLoading || !message.trim()}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                }}
              >
                Enter
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 10l-5 5 5 5"/>
                  <path d="M20 4v7a4 4 0 01-4 4H4"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Keep MessageItem.Avatar for compatibility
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
