import { ButtonHTMLAttributes, forwardRef } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg'
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className = '', size = 'md', children, ...props }, ref) => {
    const sizes = {
      sm: 'p-1.5',
      md: 'p-2',
      lg: 'p-3',
    }

    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded-lg transition-colors hover:opacity-80 focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size]} ${className}`}
        style={{ color: 'var(--color-text-secondary)' }}
        {...props}
      >
        {children}
      </button>
    )
  }
)

IconButton.displayName = 'IconButton'
