// /workspaces/Knowledge-payment/frontend/src/components/ui/Button.tsx
// 按钮组件
// 使用原生 HTML button 元素，配合 Tailwind CSS 实现极简主义设计
// RELEVANT FILES: src/lib/utils.ts, tailwind.config.ts, src/styles/globals.css, src/app/page.tsx

'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

// 按钮变体类型
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

// 按钮尺寸类型
type ButtonSize = 'sm' | 'md' | 'lg'

// 扩展的按钮属性接口
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  fullWidth?: boolean
  className?: string
  children: React.ReactNode
}

/**
 * 按钮组件
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   点击我
 * </Button>
 *
 * <Button variant="outline" loading>
 *   加载中...
 * </Button>
 * ```
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // 基础样式：所有按钮共享
    const baseStyles = cn(
      'inline-flex items-center justify-center gap-2',
      'font-medium rounded-lg',
      'transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
      'active:scale-[0.98]'
    )

    // 变体样式：定义不同按钮类型的外观
    const variantStyles = {
      primary: cn(
        'bg-accent-600 text-primary-white',
        'hover:bg-accent-700',
        'focus-visible:ring-accent-600',
        'shadow-sm hover:shadow-md'
      ),
      secondary: cn(
        'bg-neutral-900 text-primary-white',
        'hover:bg-neutral-800',
        'focus-visible:ring-neutral-900',
        'shadow-sm hover:shadow-md'
      ),
      outline: cn(
        'bg-transparent text-neutral-900 border-2 border-neutral-300',
        'hover:bg-neutral-50 hover:border-neutral-400',
        'focus-visible:ring-neutral-900'
      ),
      ghost: cn(
        'bg-transparent text-neutral-900',
        'hover:bg-neutral-100',
        'focus-visible:ring-neutral-900'
      ),
      danger: cn(
        'bg-error text-primary-white',
        'hover:bg-red-600',
        'focus-visible:ring-error',
        'shadow-sm hover:shadow-md'
      ),
    }

    // 尺寸样式：定义按钮的大小
    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm h-8',
      md: 'px-4 py-2 text-base h-10',
      lg: 'px-6 py-3 text-lg h-12',
    }

    // 全宽样式
    const widthStyles = fullWidth ? 'w-full' : ''

    // 合并所有样式
    const buttonStyles = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      widthStyles,
      className
    )

    return (
      <button
        ref={ref}
        className={buttonStyles}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
