import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme, SupportedLanguage } from '@/types'

interface UIState {
  theme: Theme
  language: SupportedLanguage
  sidebarOpen: boolean
  rightPanelOpen: boolean

  // Actions
  setTheme: (theme: Theme) => void
  setLanguage: (language: SupportedLanguage) => void
  toggleSidebar: () => void
  toggleRightPanel: () => void
  setSidebarOpen: (open: boolean) => void
  setRightPanelOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      language: 'de',
      sidebarOpen: true,
      rightPanelOpen: true,

      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      toggleRightPanel: () => set((state) => ({ rightPanelOpen: !state.rightPanelOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setRightPanelOpen: (open) => set({ rightPanelOpen: open }),
    }),
    {
      name: 'dlubal-ui-storage',
    }
  )
)
