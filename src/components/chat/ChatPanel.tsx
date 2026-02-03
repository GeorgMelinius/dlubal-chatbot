import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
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

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <section className="flex-1 flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.length === 0 ? (
            <WelcomeMessage />
          ) : (
            messages.map((message) => (
              <MessageItem key={message.id} message={message} />
            ))
          )}

          {isLoading && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <ChatInput onSend={onSendMessage} disabled={isLoading} />
    </section>
  )
}

function WelcomeMessage() {
  const { t } = useTranslation()

  return (
    <div className="text-center py-12">
      <div
        className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-8 h-8 text-white"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <h2
        className="text-xl font-semibold mb-2"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Dlubal Chatbot
      </h2>
      <p
        className="max-w-md mx-auto"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        {t('chat.welcome')}
      </p>
    </div>
  )
}
