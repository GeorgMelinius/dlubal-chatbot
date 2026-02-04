import { useEffect, useRef } from 'react'
import { Pencil, Download, ArrowRight } from 'lucide-react'
import { MessageItem } from './MessageItem'
import { ChatInput } from './ChatInput'
import { TypingIndicator } from './TypingIndicator'
import { useChatStore } from '@/store/chatStore'

interface ChatPanelProps {
  onSendMessage: (message: string) => void
}

export function ChatPanel({ onSendMessage }: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { conversations, activeConversationId, isLoading } = useChatStore()

  const activeConversation = conversations.find((c) => c.id === activeConversationId)
  const messages = activeConversation?.messages || []
  const modelName = activeConversation?.title || 'New Chat'

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <section className="flex-1 flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto py-8 px-4">
          {messages.length === 0 ? (
            <WelcomeMessage modelName={modelName} />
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

      {/* Input Area */}
      <div
        className="border-t"
        style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
      >
        <div className="max-w-2xl mx-auto p-4">
          {/* Model Selector */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm"
              style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
            >
              <MessageItem.Avatar size="xs" />
              <span>Model edit:</span>
              <span style={{ color: 'var(--color-text-primary)' }} className="font-medium">
                {modelName}
              </span>
              <button className="ml-1">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
              </button>
            </div>

            <div className="flex-1" />

            {/* Action Buttons */}
            <button
              className="p-2 rounded-lg transition-colors"
              style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
            >
              <Pencil size={16} />
            </button>
            <button
              className="p-2 rounded-lg transition-colors"
              style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
            >
              <Download size={16} />
            </button>
            <button
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
            >
              Build
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Chat Input */}
          <ChatInput onSend={onSendMessage} disabled={isLoading} />
        </div>
      </div>
    </section>
  )
}

interface WelcomeMessageProps {
  modelName: string
}

function WelcomeMessage({ modelName }: WelcomeMessageProps) {
  return (
    <div className="text-center py-16">
      {/* Avatar */}
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div
          className="w-full h-full rounded-full overflow-hidden avatar-ring"
          style={{ backgroundColor: 'var(--color-surface-alt)' }}
        >
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face"
            alt="AI Assistant"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Welcome Text */}
      <h2
        className="text-lg mb-1"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Let's start working together on
      </h2>
      <h2
        className="text-lg font-semibold flex items-center justify-center gap-2"
        style={{ color: 'var(--color-text-primary)' }}
      >
        your
        <span
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded"
          style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
        >
          <MessageItem.Avatar size="xs" />
          {modelName}
        </span>
      </h2>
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
