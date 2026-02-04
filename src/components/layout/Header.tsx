import { Moon, Sun, Search, Grid3X3, Settings, HelpCircle, Bell } from 'lucide-react'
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
  const { language, setLanguage } = useUIStore()

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  return (
    <header
      className="h-12 px-3 flex items-center justify-between"
      style={{ backgroundColor: 'var(--color-primary)' }}
    >
      {/* Left: Logo and Navigation Icons */}
      <div className="flex items-center gap-1">
        {/* Logo */}
        <div className="flex items-center gap-2 px-2 py-1 mr-2">
          <div
            className="w-7 h-7 rounded flex items-center justify-center font-bold text-white text-sm"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            D:
          </div>
          <span className="text-white font-semibold text-sm hidden sm:block">DLUBAL CHAT</span>
        </div>

        {/* Toolbar Icons */}
        <div className="flex items-center">
          {[Grid3X3, Settings].map((Icon, idx) => (
            <button
              key={idx}
              className="p-2 rounded hover:bg-white/10 transition-colors"
            >
              <Icon size={18} className="text-white/80" />
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-white/20 mx-2" />

        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
          <input
            type="text"
            placeholder="Search for..."
            className="pl-9 pr-4 py-1.5 text-sm rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white/40 w-48"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        {/* Language Selector */}
        <div className="flex items-center gap-0.5 mr-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                language === lang.code
                  ? 'bg-white/20 text-white font-medium'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Notifications */}
        <button className="p-2 rounded hover:bg-white/10 transition-colors relative">
          <Bell size={18} className="text-white/80" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-accent)] rounded-full" />
        </button>

        {/* Help */}
        <button className="p-2 rounded hover:bg-white/10 transition-colors">
          <HelpCircle size={18} className="text-white/80" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded hover:bg-white/10 transition-colors"
          title={isDark ? t('settings.light') : t('settings.dark')}
        >
          {isDark ? (
            <Sun size={18} className="text-white/80" />
          ) : (
            <Moon size={18} className="text-white/80" />
          )}
        </button>

        {/* User Avatar */}
        <button className="ml-2 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-medium">
          U
        </button>
      </div>
    </header>
  )
}
