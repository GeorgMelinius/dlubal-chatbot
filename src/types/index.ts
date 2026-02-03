// Message Types
export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  sources?: Source[]
}

// Source Types
export interface Source {
  id: string
  title: string
  url: string
  type: 'documentation' | 'faq' | 'manual' | 'article'
}

// Conversation Types
export interface Conversation {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

// Prompt Types
export interface PredefinedPrompt {
  id: string
  text: string
  category: string
}

// User Types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  language: SupportedLanguage
}

// Supported Languages
export type SupportedLanguage = 'de' | 'en' | 'fr' | 'es' | 'it' | 'pl' | 'cs'

// Theme Types
export type Theme = 'light' | 'dark' | 'system'

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface ChatResponse {
  response: string
  sources: Source[]
}
