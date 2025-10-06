// /workspaces/Knowledge-payment/frontend/src/lib/utils.ts
// 工具函数库
// 提供常用的辅助函数，如 className 合并、格式化等
// RELEVANT FILES: src/components/ui/Button.tsx, tailwind.config.ts, src/styles/globals.css

import { type ClassValue, clsx } from 'clsx'

/**
 * 合并多个 className，支持条件类名
 * 使用 clsx 处理条件类名和重复类名
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/**
 * 格式化货币
 * @param amount - 金额
 * @param currency - 货币符号，默认为 '¥'
 */
export function formatCurrency(amount: number, currency: string = '¥'): string {
  return `${currency}${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/**
 * 防抖函数
 * @param fn - 要防抖的函数
 * @param delay - 延迟时间（毫秒）
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

/**
 * 节流函数
 * @param fn - 要节流的函数
 * @param limit - 限制时间（毫秒）
 */
export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}
