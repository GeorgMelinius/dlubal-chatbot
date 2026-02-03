import { useState, KeyboardEvent, useRef, useEffect } from 'react'
import { Send, Paperclip } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const { t } = useTranslation()
  const [message, setMessage] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [message])

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSend(message.trim())
      setMessage('')
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div
      className="border-t p-4"
      style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-background)' }}
    >
      <div className="max-w-3xl mx-auto">
        <div
          className="flex items-end gap-2 p-2 rounded-2xl border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <button
            className="p-2 rounded-lg hover:opacity-80 transition-colors flex-shrink-0"
            style={{ color: 'var(--color-text-secondary)' }}
            title="Datei anhängen"
          >
            <Paperclip size={20} />
          </button>

          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('chat.placeholder')}
            disabled={disabled}
            rows={1}
            className="flex-1 resize-none bg-transparent border-none focus:outline-none text-sm leading-relaxed max-h-[200px]"
            style={{ color: 'var(--color-text-primary)' }}
          />

          <Button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            size="sm"
            className="flex-shrink-0 rounded-xl"
          >
            <Send size={18} />
          </Button>
        </div>

        <p
          className="text-xs text-center mt-2"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Enter zum Senden, Shift+Enter für neue Zeile
        </p>
      </div>
    </div>
  )
}
