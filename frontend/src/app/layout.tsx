// /workspaces/Knowledge-payment/frontend/src/app/layout.tsx
// 根布局组件
// 定义整个应用的 HTML 结构和全局样式，所有页面的公共布局
// RELEVANT FILES: src/styles/globals.css, src/app/page.tsx, next.config.js

import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'

// 配置 Inter 字体
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Knowledge Payment',
  description: 'AI 驱动的知识付费平台',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563EB',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className="min-h-screen bg-primary-white antialiased">
        {children}
      </body>
    </html>
  )
}
