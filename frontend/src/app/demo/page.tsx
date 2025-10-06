// /workspaces/Knowledge-payment/frontend/src/app/demo/page.tsx
// 组件演示页面
// 展示所有基础 UI 组件的使用方法和不同状态
// RELEVANT FILES: src/components/ui/Button.tsx, src/components/ui/Input.tsx, src/app/layout.tsx

'use client'

import { useState } from 'react'
import { Button, Input } from '@/components/ui'

export default function DemoPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    if (!email || !password) {
      setError(true)
    } else {
      setError(false)
      console.log('提交表单:', { email, password })
    }
  }

  return (
    <main className="min-h-screen bg-neutral-50 py-12">
      <div className="container max-w-6xl space-y-12">
        {/* 页面标题 */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold">组件演示</h1>
          <p className="text-neutral-600">
            基于 Base UI 和 Tailwind CSS 构建的极简主义组件库
          </p>
        </div>

        {/* 按钮组件演示 */}
        <section className="card p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">按钮组件</h2>
            <p className="text-neutral-600">支持多种变体、尺寸和状态</p>
          </div>

          {/* 变体 */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">变体</h3>
            <div className="flex gap-4 flex-wrap">
              <Button variant="primary">主要按钮</Button>
              <Button variant="secondary">次要按钮</Button>
              <Button variant="outline">轮廓按钮</Button>
              <Button variant="ghost">幽灵按钮</Button>
              <Button variant="danger">危险按钮</Button>
            </div>
          </div>

          {/* 尺寸 */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">尺寸</h3>
            <div className="flex gap-4 items-center flex-wrap">
              <Button size="sm">小按钮</Button>
              <Button size="md">中按钮</Button>
              <Button size="lg">大按钮</Button>
            </div>
          </div>

          {/* 状态 */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">状态</h3>
            <div className="flex gap-4 flex-wrap">
              <Button variant="primary" disabled>
                禁用状态
              </Button>
              <Button variant="primary" loading>
                加载中...
              </Button>
              <Button variant="primary" fullWidth>
                全宽按钮
              </Button>
            </div>
          </div>
        </section>

        {/* 输入框组件演示 */}
        <section className="card p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">输入框组件</h2>
            <p className="text-neutral-600">支持标签、提示文本和错误状态</p>
          </div>

          {/* 基础输入框 */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">基础用法</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="请输入内容"
              />
              <Input
                label="用户名"
                placeholder="请输入用户名"
              />
            </div>
          </div>

          {/* 尺寸 */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">尺寸</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input size="sm" placeholder="小尺寸" />
              <Input size="md" placeholder="中尺寸" />
              <Input size="lg" placeholder="大尺寸" />
            </div>
          </div>

          {/* 状态 */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">状态</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="邮箱"
                type="email"
                placeholder="example@email.com"
                helperText="我们不会分享您的邮箱地址"
              />
              <Input
                label="密码"
                type="password"
                error
                helperText="密码长度至少为 8 位"
              />
              <Input
                label="禁用状态"
                disabled
                placeholder="此字段已禁用"
              />
              <Input
                label="全宽输入框"
                fullWidth
                placeholder="占满容器宽度"
              />
            </div>
          </div>
        </section>

        {/* 表单示例 */}
        <section className="card p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">表单示例</h2>
            <p className="text-neutral-600">组合使用按钮和输入框组件</p>
          </div>

          <div className="max-w-md space-y-4">
            <Input
              label="邮箱地址"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error && !email}
              helperText={error && !email ? '请输入邮箱地址' : ''}
              fullWidth
            />
            <Input
              label="密码"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={error && !password}
              helperText={error && !password ? '请输入密码' : ''}
              fullWidth
            />
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleSubmit}
            >
              登录
            </Button>
          </div>
        </section>

        {/* 设计原则 */}
        <section className="card p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">设计原则</h2>
            <p className="text-neutral-600">我们的 UI 设计理念</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-lg font-medium">简洁干净</h3>
              <p className="text-neutral-600">
                极简主义设计，去除不必要的装饰，聚焦核心功能
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium">黑白主色</h3>
              <p className="text-neutral-600">
                以黑白为主色调，营造专业、现代的视觉体验
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium">深蓝强调</h3>
              <p className="text-neutral-600">
                使用深蓝色作为强调色，突出重要交互元素
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium">中性灰调</h3>
              <p className="text-neutral-600">
                采用中性灰色调，避免蓝调灰，保持视觉平衡
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
