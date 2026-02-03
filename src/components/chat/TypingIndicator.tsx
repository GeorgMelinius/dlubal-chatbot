import { Bot } from 'lucide-react'

export function TypingIndicator() {
  return (
    <div className="flex gap-4">
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-primary)' }}
      >
        <Bot size={18} />
      </div>

      <div
        className="inline-flex items-center gap-1 px-4 py-3 rounded-2xl rounded-tl-md"
        style={{ backgroundColor: 'var(--color-surface)' }}
      >
        <span
          className="w-2 h-2 rounded-full animate-bounce"
          style={{ backgroundColor: 'var(--color-text-secondary)', animationDelay: '0ms' }}
        />
        <span
          className="w-2 h-2 rounded-full animate-bounce"
          style={{ backgroundColor: 'var(--color-text-secondary)', animationDelay: '150ms' }}
        />
        <span
          className="w-2 h-2 rounded-full animate-bounce"
          style={{ backgroundColor: 'var(--color-text-secondary)', animationDelay: '300ms' }}
        />
      </div>
    </div>
  )
}
