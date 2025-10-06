# 前端开发规范

本文档定义了 Knowledge Payment 前端项目的开发规范和最佳实践。

## 文件命名规范

### 组件文件

- **UI 组件**: PascalCase，如 `Button.tsx`、`Input.tsx`、`Card.tsx`
- **功能组件**: PascalCase，如 `UserProfile.tsx`、`CourseCard.tsx`
- **布局组件**: PascalCase，如 `Header.tsx`、`Footer.tsx`、`Sidebar.tsx`
- **页面组件**: 使用 `page.tsx`（Next.js App Router 约定）

### 非组件文件

- **工具函数**: camelCase，如 `utils.ts`、`formatters.ts`、`validators.ts`
- **类型定义**: PascalCase + `.types.ts`，如 `User.types.ts`、`Course.types.ts`
- **常量文件**: UPPER_SNAKE_CASE，如 `CONSTANTS.ts`、`API_ROUTES.ts`
- **配置文件**: camelCase 或 kebab-case，如 `next.config.js`、`tailwind.config.ts`

### 目录命名

- **小写 + 连字符**: 如 `user-profile/`、`course-detail/`
- **或单词**: 如 `ui/`、`features/`、`layouts/`

## 目录结构规范

```
src/
├── app/                        # Next.js App Router 页面
│   ├── (auth)/                # 路由组（不影响 URL）
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/             # 普通路由
│   ├── layout.tsx            # 根布局
│   └── page.tsx              # 首页
├── components/                # 组件目录
│   ├── ui/                   # 基础 UI 组件（通用、可复用）
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── index.ts          # 统一导出
│   ├── features/             # 功能组件（业务相关）
│   │   ├── user-profile/
│   │   │   ├── UserAvatar.tsx
│   │   │   ├── UserInfo.tsx
│   │   │   └── index.ts
│   │   └── course-card/
│   └── layouts/              # 布局组件
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── Sidebar.tsx
├── lib/                      # 工具函数库
│   ├── utils.ts              # 通用工具
│   ├── formatters.ts         # 格式化函数
│   ├── validators.ts         # 验证函数
│   └── api.ts                # API 调用
├── styles/                   # 样式文件
│   └── globals.css           # 全局样式
├── types/                    # TypeScript 类型定义
│   ├── User.types.ts
│   ├── Course.types.ts
│   └── index.ts
└── hooks/                    # 自定义 Hooks
    ├── useAuth.ts
    ├── useCourse.ts
    └── index.ts
```

## 组件开发规范

### 组件文件结构

每个组件文件应遵循以下结构：

```tsx
// /workspaces/Knowledge-payment/frontend/src/components/ui/ComponentName.tsx
// 组件功能描述
// 组件存在原因和使用场景
// RELEVANT FILES: 相关文件1, 相关文件2, 相关文件3

'use client' // 如果是客户端组件

// 1. 外部依赖导入
import * as React from 'react'
import { SomeLibrary } from 'some-library'

// 2. 内部依赖导入
import { cn } from '@/lib/utils'
import type { SomeType } from '@/types'

// 3. 类型定义
export interface ComponentNameProps {
  /**
   * 属性描述
   */
  propName: string
  /**
   * 可选属性描述
   */
  optionalProp?: boolean
}

// 4. 常量定义（如果需要）
const DEFAULT_VALUE = 'default'

// 5. 组件实现
const ComponentName = React.forwardRef<HTMLElement, ComponentNameProps>(
  ({ propName, optionalProp = false, ...props }, ref) => {
    // Hooks 调用
    const [state, setState] = React.useState(false)

    // 事件处理函数
    const handleClick = () => {
      // 处理逻辑
    }

    // 样式计算
    const componentStyles = cn(
      'base-styles',
      optionalProp && 'conditional-styles'
    )

    // 渲染
    return (
      <element ref={ref} className={componentStyles} {...props}>
        {/* 子元素 */}
      </element>
    )
  }
)

// 6. 设置 displayName（调试用）
ComponentName.displayName = 'ComponentName'

// 7. 导出
export default ComponentName
```

### 组件分类

#### UI 组件（基础组件）

**特征:**
- 通用、可复用
- 不包含业务逻辑
- 完全受控或无状态
- 样式可定制

**示例:**
```tsx
// Button.tsx
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}
```

#### Features 组件（功能组件）

**特征:**
- 包含业务逻辑
- 与特定功能相关
- 可能包含状态管理
- 复用范围有限

**示例:**
```tsx
// CourseCard.tsx
export interface CourseCardProps {
  course: Course
  onEnroll?: (courseId: string) => void
}
```

#### Layouts 组件（布局组件）

**特征:**
- 定义页面结构
- 通常包含导航、页头、页脚
- 处理全局状态
- 响应式布局

**示例:**
```tsx
// Header.tsx
export interface HeaderProps {
  user?: User
  onLogout?: () => void
}
```

## 代码风格规范

### TypeScript 规范

```tsx
// ✅ 正确：使用 interface 定义 Props
export interface ButtonProps {
  variant: 'primary' | 'secondary'
  onClick?: () => void
}

// ❌ 错误：使用 type（除非必要）
export type ButtonProps = {
  variant: 'primary' | 'secondary'
}

// ✅ 正确：使用可选参数
function greet(name?: string) {
  return `Hello, ${name ?? 'Guest'}`
}

// ❌ 错误：使用 undefined
function greet(name: string | undefined) {
  return `Hello, ${name ?? 'Guest'}`
}
```

### React 规范

```tsx
// ✅ 正确：使用 forwardRef
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => <button ref={ref} {...props} />
)

// ✅ 正确：使用解构 + 默认值
const Button = ({ variant = 'primary', children, ...props }) => {
  // ...
}

// ✅ 正确：使用条件类名
const buttonClasses = cn(
  'base-class',
  variant === 'primary' && 'primary-class',
  disabled && 'disabled-class'
)

// ❌ 错误：使用三元表达式嵌套
const buttonClasses = variant === 'primary'
  ? disabled ? 'primary disabled' : 'primary'
  : disabled ? 'secondary disabled' : 'secondary'
```

### Hooks 使用规范

```tsx
// ✅ 正确：Hooks 顺序固定
function Component() {
  const [state, setState] = useState()
  const ref = useRef()
  useEffect(() => {}, [])

  // ...
}

// ❌ 错误：条件调用 Hooks
function Component({ condition }) {
  if (condition) {
    useState() // 错误！
  }
}

// ✅ 正确：自定义 Hook 命名
function useUserData(userId: string) {
  // ...
}

// ❌ 错误：不符合规范的命名
function getUserData(userId: string) {
  // 使用了 hooks 但没有 use 前缀
}
```

## 样式规范

### Tailwind CSS 使用

```tsx
// ✅ 正确：使用 Tailwind 类名
<button className="px-4 py-2 bg-accent-600 text-white rounded-lg">
  Click me
</button>

// ✅ 正确：使用 cn 合并类名
const buttonClasses = cn(
  'px-4 py-2 rounded-lg',
  variant === 'primary' && 'bg-accent-600 text-white',
  variant === 'secondary' && 'bg-neutral-900 text-white'
)

// ❌ 错误：避免使用内联样式（除非必要）
<button style={{ padding: '8px 16px' }}>Click me</button>

// ✅ 正确：响应式设计
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
```

### 颜色使用规范

```tsx
// ✅ 主色调
bg-primary-white    // 白色背景
bg-primary-black    // 黑色背景
text-neutral-900    // 黑色文字

// ✅ 强调色
bg-accent-600       // 主要强调色
bg-accent-700       // 悬停状态
text-accent-600     // 强调文字

// ✅ 中性灰
bg-neutral-50       // 最浅灰
bg-neutral-500      // 中等灰
bg-neutral-900      // 最深灰

// ✅ 功能色
text-success        // 成功
text-warning        // 警告
text-error          // 错误
```

## 性能优化规范

### 组件优化

```tsx
// ✅ 正确：使用 React.memo 避免不必要的重渲染
const ExpensiveComponent = React.memo(({ data }) => {
  // 复杂的渲染逻辑
})

// ✅ 正确：使用 useMemo 缓存计算结果
const sortedData = React.useMemo(
  () => data.sort((a, b) => a.value - b.value),
  [data]
)

// ✅ 正确：使用 useCallback 缓存函数
const handleClick = React.useCallback(() => {
  console.log('Clicked')
}, [])

// ❌ 错误：在渲染中创建新对象/函数
<Component onClick={() => console.log('Clicked')} />
<Component style={{ padding: 10 }} />
```

### 代码分割

```tsx
// ✅ 正确：使用动态导入
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>,
})

// ✅ 正确：懒加载路由
const Dashboard = lazy(() => import('./pages/Dashboard'))
```

## 可访问性规范

```tsx
// ✅ 正确：使用语义化 HTML
<button type="button">Click me</button>
<nav>...</nav>
<main>...</main>

// ✅ 正确：添加 ARIA 属性
<button aria-label="关闭对话框" onClick={onClose}>
  <CloseIcon />
</button>

// ✅ 正确：键盘导航支持
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
  Clickable div
</div>

// ✅ 正确：表单标签
<label htmlFor="email">邮箱</label>
<input id="email" type="email" />
```

## 测试规范

### 组件测试

```tsx
// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('handles click events', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('shows loading state', () => {
    render(<Button loading>Click me</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
```

## 注释规范

```tsx
/**
 * 按钮组件
 *
 * 基于 MUI Base UI 的无样式按钮，使用 Tailwind CSS 实现设计
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   点击我
 * </Button>
 * ```
 */

// 单行注释：解释为什么这样做
const value = calculateComplexValue() // 计算复杂值以优化性能

/**
 * 多行注释：
 * 1. 解释复杂逻辑
 * 2. 说明设计决策
 * 3. 提供使用示例
 */
```

## Git 提交规范

```bash
# 格式
<type>(<scope>): <subject>

# 类型
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式（不影响功能）
refactor: 重构
perf: 性能优化
test: 测试相关
chore: 构建/工具相关

# 示例
feat(ui): 添加 Button 组件
fix(input): 修复输入框验证问题
docs(readme): 更新组件使用文档
```

## 常见问题

### Q: 什么时候使用 'use client'？

A: 当组件需要使用以下功能时：
- useState、useEffect 等 React Hooks
- 浏览器 API（如 window、localStorage）
- 事件处理（onClick、onChange 等）

### Q: 如何选择组件存放位置？

A:
- 通用、可复用的基础组件 → `ui/`
- 业务相关的功能组件 → `features/`
- 页面布局组件 → `layouts/`

### Q: 何时使用 forwardRef？

A: 当组件需要：
- 暴露 DOM 节点给父组件
- 被包装在 HOC 中
- 需要支持 ref 属性

## 参考资源

- [React 官方文档](https://react.dev/)
- [Next.js 文档](https://nextjs.org/docs)
- [TypeScript 最佳实践](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [Tailwind CSS 最佳实践](https://tailwindcss.com/docs/reusing-styles)
