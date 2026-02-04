import { ReactNode } from 'react'

interface Tab {
  id: string
  label: string
  icon?: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabId: string) => void
  variant?: 'primary' | 'secondary' | 'panel'
}

export function Tabs({ tabs, activeTab, onTabChange, variant = 'secondary' }: TabsProps) {
  const variants = {
    primary: {
      container: 'flex gap-1 px-2',
      tab: 'px-4 py-2 text-sm font-medium rounded-t-lg transition-colors',
      active: 'bg-white text-[var(--color-primary)]',
      inactive: 'text-white/70 hover:text-white hover:bg-white/10',
    },
    secondary: {
      container: 'flex border-b',
      tab: 'px-4 py-2.5 text-sm font-medium transition-colors relative',
      active: 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[var(--color-accent)]',
      inactive: 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]',
    },
    panel: {
      container: 'flex gap-1 p-1 rounded-lg',
      tab: 'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
      active: 'bg-[var(--color-primary)] text-white',
      inactive: 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-alt)]',
    },
  }

  const style = variants[variant]

  return (
    <div
      className={style.container}
      style={{ borderColor: variant === 'secondary' ? 'var(--color-border)' : undefined }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`${style.tab} ${activeTab === tab.id ? style.active : style.inactive}`}
        >
          <span className="flex items-center gap-2">
            {tab.icon}
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  )
}
