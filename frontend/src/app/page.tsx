// /workspaces/Knowledge-payment/frontend/src/app/page.tsx
// 首页组件
// 应用的主入口页面，展示核心功能和示例组件
// RELEVANT FILES: src/app/layout.tsx, src/components/ui/Button.tsx, src/components/features/Demo.tsx

import Button from '@/components/ui/Button'

export default function HomePage() {
  return (
    <main className="min-h-screen flex-center flex-col gap-8 p-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-black to-neutral-600 bg-clip-text text-transparent">
          Knowledge Payment
        </h1>
        <p className="text-neutral-600 text-lg max-w-2xl">
          AI 驱动的知识付费平台 - 简洁、干净、极简主义
        </p>
      </div>

      {/* 按钮示例 */}
      <div className="flex gap-4 flex-wrap justify-center">
        <Button variant="primary" size="md">
          主要按钮
        </Button>
        <Button variant="secondary" size="md">
          次要按钮
        </Button>
        <Button variant="outline" size="md">
          轮廓按钮
        </Button>
        <Button variant="ghost" size="md">
          幽灵按钮
        </Button>
      </div>

      {/* 不同尺寸 */}
      <div className="flex gap-4 items-center flex-wrap justify-center">
        <Button variant="primary" size="sm">
          小按钮
        </Button>
        <Button variant="primary" size="md">
          中按钮
        </Button>
        <Button variant="primary" size="lg">
          大按钮
        </Button>
      </div>

      {/* 禁用状态 */}
      <div className="flex gap-4 flex-wrap justify-center">
        <Button variant="primary" disabled>
          禁用按钮
        </Button>
        <Button variant="outline" disabled>
          禁用轮廓
        </Button>
      </div>

      {/* 加载状态 */}
      <div className="flex gap-4 flex-wrap justify-center">
        <Button variant="primary" loading>
          加载中...
        </Button>
      </div>
    </main>
  )
}
