import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { RightPanel } from '@/components/layout/RightPanel'
import { Sidebar } from '@/components/sidebar/Sidebar'
import { ChatPanel } from '@/components/chat/ChatPanel'
import { ResizablePanel } from '@/components/ui/ResizablePanel'
import { useChatStore } from '@/store/chatStore'
import { useUIStore } from '@/store/uiStore'
import { useTheme } from '@/hooks/useTheme'
import type { PredefinedPrompt, Source, Message } from '@/types'

// Mock predefined prompts - später von API laden
const defaultPrompts: PredefinedPrompt[] = [
  { id: '1', text: 'Wie berechne ich eine Stahlkonstruktion?', category: 'calculation' },
  { id: '2', text: 'Was ist neu in RFEM 6?', category: 'product' },
  { id: '3', text: 'Hilfe bei der Installation', category: 'support' },
  { id: '4', text: 'Wie erstelle ich Lastkombinationen?', category: 'calculation' },
  { id: '5', text: 'Wie exportiere ich Ergebnisse?', category: 'workflow' },
]

function App() {
  const { i18n } = useTranslation()
  const { isDark } = useTheme()
  const { language, rightPanelOpen } = useUIStore()
  const {
    conversations,
    activeConversationId,
    createConversation,
    addMessage,
    setLoading,
  } = useChatStore()

  const [sources, setSources] = useState<Source[]>([])

  // Sync language with i18n
  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language, i18n])

  // Get current conversation messages for sources
  const activeConversation = conversations.find((c) => c.id === activeConversationId)
  const lastAssistantMessage = activeConversation?.messages
    .filter((m) => m.role === 'assistant')
    .slice(-1)[0]

  // Update sources when assistant message changes
  useEffect(() => {
    if (lastAssistantMessage?.sources) {
      setSources(lastAssistantMessage.sources)
    }
  }, [lastAssistantMessage])

  const handleSendMessage = async (content: string) => {
    // Create conversation if none exists
    let conversationId = activeConversationId
    if (!conversationId) {
      conversationId = createConversation()
    }

    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    addMessage(conversationId, userMessage)

    // Simulate AI response (später durch echten API-Call ersetzen)
    setLoading(true)

    try {
      // Simulierte Verzögerung
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock response - später durch n8n Webhook ersetzen
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: `Vielen Dank für Ihre Frage! Ich helfe Ihnen gerne bei "${content}".\n\nDies ist eine Demo-Antwort. In der finalen Version wird hier die Antwort vom n8n Webhook erscheinen.`,
        timestamp: new Date(),
        sources: [
          {
            id: '1',
            title: 'RFEM 6 Handbuch',
            url: 'https://www.dlubal.com/de/downloads-und-infos/dokumente/handbuecher',
            type: 'manual',
          },
        ],
      }

      addMessage(conversationId, assistantMessage)
      setSources(assistantMessage.sources || [])
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePromptClick = (prompt: string) => {
    handleSendMessage(prompt)
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div
        className="h-screen flex transition-colors overflow-hidden"
        style={{
          backgroundColor: 'var(--color-background)',
          color: 'var(--color-text-primary)',
        }}
      >
          <ResizablePanel defaultWidth={240} minWidth={200} maxWidth={350} side="left">
            <Sidebar />
          </ResizablePanel>
          <ChatPanel onSendMessage={handleSendMessage} />
          {rightPanelOpen ? (
            <ResizablePanel defaultWidth={560} minWidth={350} maxWidth={700} side="right">
              <RightPanel
                prompts={defaultPrompts}
                sources={sources}
                onPromptClick={handlePromptClick}
              />
            </ResizablePanel>
          ) : (
            <RightPanel
              prompts={defaultPrompts}
              sources={sources}
              onPromptClick={handlePromptClick}
            />
          )}
      </div>
    </div>
  )
}

export default App
