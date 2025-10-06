// /workspaces/Knowledge-payment/frontend/src/components/ui/Input.tsx
// 输入框组件
// 使用原生 HTML input 元素，配合 Tailwind CSS 实现极简主义设计
// RELEVANT FILES: src/lib/utils.ts, tailwind.config.ts, src/components/ui/Button.tsx

'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

// 输入框尺寸类型
type InputSize = 'sm' | 'md' | 'lg'

// 扩展的输入框属性接口
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: InputSize
  fullWidth?: boolean
  error?: boolean
  helperText?: string
  label?: string
  className?: string
}

/**
 * 输入框组件
 *
 * @example
 * ```tsx
 * <Input
 *   label="邮箱"
 *   placeholder="请输入邮箱地址"
 *   type="email"
 * />
 *
 * <Input
 *   label="密码"
 *   type="password"
 *   error
 *   helperText="密码长度至少为 8 位"
 * />
 * ```
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      fullWidth = false,
      error = false,
      helperText,
      label,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    // 输入框基础样式
    const inputBaseStyles = cn(
      'w-full rounded-lg border',
      'bg-primary-white text-neutral-900',
      'placeholder:text-neutral-400',
      'transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-0',
      'disabled:bg-neutral-50 disabled:text-neutral-500 disabled:cursor-not-allowed'
    )

    // 错误状态样式
    const errorStyles = error
      ? 'border-error focus:border-error focus:ring-error/20'
      : 'border-neutral-300 focus:border-accent-600 focus:ring-accent-100'

    // 尺寸样式
    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm h-8',
      md: 'px-4 py-2 text-base h-10',
      lg: 'px-5 py-3 text-lg h-12',
    }

    // 全宽样式
    const widthStyles = fullWidth ? 'w-full' : ''

    // 合并输入框样式
    const inputStyles = cn(
      inputBaseStyles,
      errorStyles,
      sizeStyles[size],
      widthStyles,
      className
    )

    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
        {/* Label */}
        {label && (
          <label className="text-sm font-medium text-neutral-900">
            {label}
          </label>
        )}

        {/* Input */}
        <input
          ref={ref}
          className={inputStyles}
          disabled={disabled}
          {...props}
        />

        {/* Helper Text */}
        {helperText && (
          <p
            className={cn(
              'text-sm',
              error ? 'text-error' : 'text-neutral-500'
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
