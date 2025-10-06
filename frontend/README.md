# Knowledge Payment - 前端应用

AI 驱动的知识付费平台前端应用，基于 Next.js 14、Base UI 和 Tailwind CSS 构建。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **UI 库**: MUI Base UI (无样式组件)
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **包管理**: npm/yarn/pnpm

## 快速开始

### 安装依赖

```bash
cd frontend
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm run start
```

### 类型检查

```bash
npm run type-check
```

### Lint 检查

```bash
npm run lint
```

## 项目结构

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 首页
│   │   └── demo/              # 组件演示页面
│   ├── components/            # 组件目录
│   │   ├── ui/               # 基础 UI 组件
│   │   │   ├── Button.tsx    # 按钮组件
│   │   │   ├── Input.tsx     # 输入框组件
│   │   │   └── index.ts      # 统一导出
│   │   ├── features/         # 功能组件
│   │   └── layouts/          # 布局组件
│   ├── styles/               # 样式文件
│   │   └── globals.css       # 全局样式
│   ├── lib/                  # 工具函数
│   │   └── utils.ts          # 通用工具
│   └── types/                # TypeScript 类型定义
├── public/                    # 静态资源
├── tailwind.config.ts        # Tailwind 配置
├── next.config.js            # Next.js 配置
├── tsconfig.json             # TypeScript 配置
└── package.json              # 依赖配置
```

## 组件规范

### 命名规范

1. **组件文件**: 使用 PascalCase，如 `Button.tsx`、`UserProfile.tsx`
2. **工具文件**: 使用 camelCase，如 `utils.ts`、`formatters.ts`
3. **类型文件**: 使用 PascalCase，如 `User.types.ts`

### 目录分类

- **ui/**: 基础 UI 组件（按钮、输入框、卡片等）
- **features/**: 业务功能组件（用户资料、课程卡片等）
- **layouts/**: 布局组件（页头、页脚、侧边栏等）

### 组件结构

每个组件文件必须包含：

```tsx
// 1. 文件路径和位置
// 2. 组件功能描述
// 3. 组件存在原因
// 4. RELEVANT FILES: 相关文件列表

'use client' // 客户端组件标记（如需要）

import * as React from 'react'
// ... 其他导入

// 类型定义
export interface ComponentProps {
  // ...
}

// 组件实现
const Component = React.forwardRef<HTMLElement, ComponentProps>(
  (props, ref) => {
    // 组件逻辑
    return (
      // JSX
    )
  }
)

Component.displayName = 'Component'

export default Component
```

## 设计原则

### 视觉设计

- **简洁干净**: 极简主义设计，去除不必要的装饰
- **黑白主色**: 以黑白为主色调，营造专业视觉体验
- **深蓝强调**: 使用深蓝色（#2563EB）作为强调色
- **中性灰调**: 采用中性灰，避免蓝调灰

### 组件设计

- **无样式基础**: 使用 Base UI 提供无样式组件
- **Tailwind 定制**: 所有样式通过 Tailwind CSS 实现
- **响应式优先**: 移动优先的响应式设计
- **可访问性**: 遵循 WCAG 2.1 标准

### 代码原则

- **类型安全**: 使用 TypeScript 确保类型安全
- **组件复用**: 构建可复用的组件库
- **性能优化**: 使用 React.memo、useMemo 等优化性能
- **代码简洁**: 保持文件在 300 行以内

## 样式系统

### 颜色规范

```tsx
// 主色调
primary-white: '#FFFFFF'
primary-black: '#000000'

// 强调色
accent-600: '#2563EB'  // 主要强调色
accent-700: '#1D4ED8'  // 悬停状态

// 中性灰
neutral-50 ~ neutral-950

// 功能色
success: '#10B981'
warning: '#F59E0B'
error: '#EF4444'
```

### 间距规范

基于 4px 网格系统：

- sm: 4px
- md: 8px
- lg: 16px
- xl: 24px
- 2xl: 32px

### 圆角规范

- sm: 4px
- DEFAULT: 8px
- md: 12px
- lg: 16px
- xl: 24px

## 组件使用示例

### Button 组件

```tsx
import { Button } from '@/components/ui'

// 基础用法
<Button variant="primary" size="md">
  点击我
</Button>

// 加载状态
<Button variant="primary" loading>
  加载中...
</Button>

// 禁用状态
<Button variant="outline" disabled>
  禁用按钮
</Button>

// 全宽按钮
<Button variant="primary" fullWidth>
  全宽按钮
</Button>
```

### Input 组件

```tsx
import { Input } from '@/components/ui'

// 基础用法
<Input placeholder="请输入内容" />

// 带标签和提示
<Input
  label="邮箱"
  type="email"
  placeholder="your@email.com"
  helperText="我们不会分享您的邮箱"
/>

// 错误状态
<Input
  label="密码"
  type="password"
  error
  helperText="密码长度至少为 8 位"
/>

// 全宽输入框
<Input label="用户名" fullWidth />
```

## 演示页面

访问 `/demo` 路由查看所有组件的使用示例和不同状态展示。

## 开发注意事项

1. **头部注释**: 每个文件必须包含 4 行头部注释
2. **中文注释**: 所有注释和说明使用中文
3. **类型定义**: 为所有组件和函数提供完整的类型定义
4. **响应式设计**: 确保所有组件在移动端和桌面端都能正常显示
5. **可访问性**: 为交互元素添加适当的 ARIA 属性

## 待办事项

- [ ] 添加更多基础 UI 组件（Card、Modal、Dropdown 等）
- [ ] 实现主题切换功能（浅色/深色模式）
- [ ] 添加动画和过渡效果
- [ ] 编写组件单元测试
- [ ] 添加 Storybook 文档

## 相关文档

- [Next.js 文档](https://nextjs.org/docs)
- [MUI Base UI 文档](https://mui.com/base-ui/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [TypeScript 文档](https://www.typescriptlang.org/docs)
