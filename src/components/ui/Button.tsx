import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary: 'text-white hover:opacity-90 focus:ring-[var(--color-primary)]',
      secondary: 'border hover:opacity-80 focus:ring-[var(--color-primary)]',
      ghost: 'hover:opacity-80',
      danger: 'text-white focus:ring-red-500',
    }

    const variantStyles = {
      primary: { backgroundColor: 'var(--color-primary)' },
      secondary: { borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-primary)' },
      ghost: { backgroundColor: 'transparent', color: 'var(--color-text-primary)' },
      danger: { backgroundColor: 'var(--color-error)' },
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    }

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        style={variantStyles[variant]}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
