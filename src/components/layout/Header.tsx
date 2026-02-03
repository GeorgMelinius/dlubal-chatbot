import { Moon, Sun, Menu } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/hooks/useTheme'
import { useUIStore } from '@/store/uiStore'
import type { SupportedLanguage } from '@/types'

const languages: { code: SupportedLanguage; label: string }[] = [
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'es', label: 'ES' },
]

export function Header() {
  const { t, i18n } = useTranslation()
  const { isDark, toggleTheme } = useTheme()
  const { language, setLanguage, sidebarOpen, toggleSidebar } = useUIStore()

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  return (
    <header
      className="h-16 px-4 flex items-center justify-between border-b"
      style={{
        backgroundColor: 'var(--color-primary)',
        borderColor: 'var(--color-primary-dark)',
      }}
    >
      <div className="flex items-center gap-4">
        {!sidebarOpen && (
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors lg:hidden"
          >
            <Menu size={20} className="text-white" />
          </button>
        )}

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <span className="text-white font-bold text-lg">D</span>
          </div>
          <h1 className="text-xl font-semibold text-white">
            Dlubal Chatbot
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Language Selector */}
        <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-2 py-1 text-sm rounded-md transition-colors ${
                language === lang.code
                  ? 'bg-white text-[var(--color-primary)] font-medium'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          title={isDark ? t('settings.light') : t('settings.dark')}
        >
          {isDark ? (
            <Sun size={20} className="text-white" />
          ) : (
            <Moon size={20} className="text-white" />
          )}
        </button>
      </div>
    </header>
  )
}
