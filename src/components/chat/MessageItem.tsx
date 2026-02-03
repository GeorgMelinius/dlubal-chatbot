import { User, Bot } from 'lucide-react'
import type { Message } from '@/types'
import { formatTime } from '@/utils/helpers'

interface MessageItemProps {
  message: Message
}

export function MessageItem({ message }: MessageItemProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
        style={{
          backgroundColor: isUser ? 'var(--color-primary)' : 'var(--color-surface)',
          color: isUser ? 'white' : 'var(--color-primary)',
        }}
      >
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-[80%] ${isUser ? 'text-right' : ''}`}>
        <div
          className={`inline-block p-4 rounded-2xl ${isUser ? 'rounded-tr-md' : 'rounded-tl-md'}`}
          style={{
            backgroundColor: isUser ? 'var(--color-primary)' : 'var(--color-surface)',
            color: isUser ? 'white' : 'var(--color-text-primary)',
          }}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
        </div>
        <p
          className="text-xs mt-1 px-2"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  )
}
