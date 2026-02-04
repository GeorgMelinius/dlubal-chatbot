import { useState, KeyboardEvent, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Clock, ChevronDown, ArrowUp } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const { t } = useTranslation()
  const [message, setMessage] = useState('')
  const [selectedModel, setSelectedModel] = useState('Opus 4.5')
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const models = ['Opus 4.5', 'Sonnet 3.5', 'Haiku 3.5']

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
    <div className="flex flex-col">
      {/* Input Area */}
      <div className="px-4 py-3">
        <textarea
          ref={inputRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('chat.placeholder')}
          disabled={disabled}
          rows={1}
          className="w-full bg-transparent border-none focus:outline-none text-sm resize-none"
          style={{ color: 'var(--color-text-primary)' }}
        />
      </div>

      {/* Bottom Bar with Icons and Model Selector */}
      <div
        className="flex items-center justify-between px-3 py-2 border-t"
        style={{ borderColor: 'var(--color-border-light)' }}
      >
        {/* Left Icons */}
        <div className="flex items-center gap-1">
          <button
            className="p-2 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <Plus size={18} />
          </button>
          <button
            className="p-2 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
            style={{ color: 'var(--color-accent)' }}
          >
            <Clock size={18} />
          </button>
        </div>

        {/* Right - Model Selector and Send Button */}
        <div className="flex items-center gap-2">
          {/* Model Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {selectedModel}
              <ChevronDown size={14} className={`transition-transform ${modelDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {modelDropdownOpen && (
              <div
                className="absolute bottom-full right-0 mb-1 w-36 rounded-lg shadow-lg border py-1 z-50"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {models.map((model) => (
                  <button
                    key={model}
                    onClick={() => {
                      setSelectedModel(model)
                      setModelDropdownOpen(false)
                    }}
                    className="w-full px-3 py-2 text-sm text-left hover:bg-[var(--color-surface-alt)] transition-colors"
                    style={{
                      color: model === selectedModel ? 'var(--color-primary)' : 'var(--color-text-primary)',
                      fontWeight: model === selectedModel ? 500 : 400,
                    }}
                  >
                    {model}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={disabled || !message.trim()}
            className="p-2 rounded-lg transition-colors disabled:opacity-50"
            style={{
              backgroundColor: message.trim() ? 'var(--color-accent)' : 'var(--color-surface-alt)',
              color: message.trim() ? 'white' : 'var(--color-text-light)',
            }}
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
