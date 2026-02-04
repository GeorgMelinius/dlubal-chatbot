import { User } from 'lucide-react'
import type { Message } from '@/types'
import { formatTime } from '@/utils/helpers'

interface MessageItemProps {
  message: Message
}

interface MessageItemComponent extends React.FC<MessageItemProps> {
  Avatar: React.FC<{ size?: 'xs' | 'sm' | 'md' }>
}

export const MessageItem: MessageItemComponent = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center overflow-hidden"
        style={{
          backgroundColor: isUser ? 'var(--color-primary)' : 'transparent',
          border: isUser ? 'none' : '2px solid var(--color-accent)',
        }}
      >
        {isUser ? (
          <User size={16} className="text-white" />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop&crop=face"
            alt="AI"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-[85%] ${isUser ? 'text-right' : ''}`}>
        <div
          className={`inline-block px-4 py-3 rounded-2xl ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
          style={{
            backgroundColor: isUser ? 'var(--color-primary)' : 'var(--color-surface)',
            color: isUser ? 'white' : 'var(--color-text-primary)',
          }}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
        </div>
        <p
          className="text-[10px] mt-1 px-2"
          style={{ color: 'var(--color-text-light)' }}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  )
}

// Avatar subcomponent for reuse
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
