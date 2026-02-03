import api from './api'
import type { ChatResponse, Conversation, ApiResponse } from '@/types'

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/chat'

export const chatService = {
  // Get all conversations
  async getConversations(): Promise<Conversation[]> {
    const response = await api.get<ApiResponse<Conversation[]>>('/conversations')
    return response.data.data || []
  },

  // Get single conversation
  async getConversation(id: string): Promise<Conversation | null> {
    const response = await api.get<ApiResponse<Conversation>>(`/conversations/${id}`)
    return response.data.data || null
  },

  // Create new conversation
  async createConversation(): Promise<Conversation> {
    const response = await api.post<ApiResponse<Conversation>>('/conversations')
    return response.data.data!
  },

  // Delete conversation
  async deleteConversation(id: string): Promise<void> {
    await api.delete(`/conversations/${id}`)
  },

  // Send message to n8n webhook
  async sendMessage(
    conversationId: string,
    message: string,
    userId?: string
  ): Promise<ChatResponse> {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversationId,
        message,
        userId,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to send message')
    }

    return response.json()
  },

  // Get predefined prompts
  async getPrompts() {
    const response = await api.get('/prompts')
    return response.data.data || []
  },
}

export default chatService
