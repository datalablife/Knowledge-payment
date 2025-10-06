# 前端环境配置指南

本指南帮助你快速设置和启动 Knowledge Payment 前端开发环境。

## 安装依赖清单

### 生产依赖

| 包名 | 版本 | 用途 |
|------|------|------|
| next | ^14.2.3 | Next.js 框架 |
| react | ^18.3.1 | React 核心库 |
| react-dom | ^18.3.1 | React DOM 渲染 |
| @mui/base | ^5.0.0-beta.40 | 无样式组件库 |
| clsx | ^2.1.1 | className 合并工具 |

### 开发依赖

| 包名 | 版本 | 用途 |
|------|------|------|
| typescript | ^5.4.5 | TypeScript 编译器 |
| @types/node | ^20.14.2 | Node.js 类型定义 |
| @types/react | ^18.3.3 | React 类型定义 |
| @types/react-dom | ^18.3.0 | React DOM 类型定义 |
| tailwindcss | ^3.4.4 | Tailwind CSS |
| postcss | ^8.4.38 | CSS 处理器 |
| autoprefixer | ^10.4.19 | CSS 自动前缀 |
| eslint | ^8.57.0 | 代码检查工具 |
| eslint-config-next | ^14.2.3 | Next.js ESLint 配置 |

## 安装步骤

### 1. 进入前端目录

```bash
cd /workspaces/Knowledge-payment/frontend
```

### 2. 安装依赖

选择你喜欢的包管理器：

```bash
# 使用 npm
npm install

# 使用 yarn
yarn install

# 使用 pnpm
pnpm install
```

### 3. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local` 文件，填入实际配置值。

### 4. 启动开发服务器

```bash
npm run dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

## 验证安装

### 1. 访问首页

打开浏览器访问 [http://localhost:3000](http://localhost:3000)，应该看到首页和按钮示例。

### 2. 访问演示页面

访问 [http://localhost:3000/demo](http://localhost:3000/demo)，查看所有组件的演示。

### 3. 检查类型

```bash
npm run type-check
```

应该没有类型错误。

### 4. 检查代码风格

```bash
npm run lint
```

应该没有 ESLint 错误。

## 配置文件说明

### package.json

定义项目依赖和脚本命令。

**关键脚本：**
- `dev`: 启动开发服务器
- `build`: 构建生产版本
- `start`: 启动生产服务器
- `lint`: 运行代码检查
- `type-check`: 运行类型检查

### next.config.js

Next.js 框架配置。

**关键配置：**
- `reactStrictMode`: 启用 React 严格模式
- `compiler.removeConsole`: 生产环境移除 console.log
- `experimental.optimizePackageImports`: 优化包导入

### tailwind.config.ts

Tailwind CSS 配置，定义设计系统。

**关键配置：**
- `colors`: 颜色系统（黑白主色、深蓝强调、中性灰）
- `fontFamily`: 字体家族
- `spacing`: 间距系统（基于 4px 网格）
- `borderRadius`: 圆角规范
- `boxShadow`: 阴影系统

### tsconfig.json

TypeScript 配置。

**关键配置：**
- `strict`: 启用严格类型检查
- `paths`: 路径别名（@/* 指向 src/*）
- `jsx`: 保留 JSX（由 Next.js 处理）

### postcss.config.js

PostCSS 配置，处理 CSS。

**插件：**
- `tailwindcss`: Tailwind CSS 处理
- `autoprefixer`: 自动添加浏览器前缀

## 目录结构

```
frontend/
├── src/                        # 源代码目录
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx        # 根布局
│   │   ├── page.tsx          # 首页
│   │   └── demo/             # 演示页面
│   │       └── page.tsx
│   ├── components/           # 组件目录
│   │   └── ui/              # 基础 UI 组件
│   │       ├── Button.tsx   # 按钮组件
│   │       ├── Input.tsx    # 输入框组件
│   │       └── index.ts     # 统一导出
│   ├── lib/                 # 工具函数
│   │   └── utils.ts         # 通用工具
│   └── styles/              # 样式文件
│       └── globals.css      # 全局样式
├── public/                   # 静态资源
├── next.config.js           # Next.js 配置
├── tailwind.config.ts       # Tailwind 配置
├── tsconfig.json            # TypeScript 配置
├── postcss.config.js        # PostCSS 配置
├── package.json             # 依赖配置
├── .eslintrc.json          # ESLint 配置
├── .gitignore              # Git 忽略文件
├── .env.example            # 环境变量示例
├── README.md               # 项目说明
├── CONVENTIONS.md          # 开发规范
└── SETUP.md                # 本文件
```

## 可用组件

### Button 组件

功能完整的按钮组件，支持多种变体和状态。

**文件位置：** `/workspaces/Knowledge-payment/frontend/src/components/ui/Button.tsx`

**主要特性：**
- 5 种变体：primary, secondary, outline, ghost, danger
- 3 种尺寸：sm, md, lg
- 加载状态
- 禁用状态
- 全宽选项

**使用示例：**
```tsx
import { Button } from '@/components/ui'

<Button variant="primary" size="md">
  点击我
</Button>
```

### Input 组件

输入框组件，支持标签、提示文本和错误状态。

**文件位置：** `/workspaces/Knowledge-payment/frontend/src/components/ui/Input.tsx`

**主要特性：**
- 3 种尺寸：sm, md, lg
- 标签支持
- 提示文本
- 错误状态
- 全宽选项

**使用示例：**
```tsx
import { Input } from '@/components/ui'

<Input
  label="邮箱"
  type="email"
  placeholder="your@email.com"
  helperText="我们不会分享您的邮箱"
/>
```

## 设计系统

### 颜色规范

```css
/* 主色调 */
--color-primary-white: #FFFFFF
--color-primary-black: #000000

/* 强调色 */
--color-accent-600: #2563EB  /* 主要强调色 */
--color-accent-700: #1D4ED8  /* 悬停状态 */

/* 中性灰 */
--color-neutral-50: #FAFAFA
--color-neutral-500: #737373
--color-neutral-900: #171717

/* 功能色 */
--color-success: #10B981
--color-warning: #F59E0B
--color-error: #EF4444
```

### 间距系统

基于 4px 网格：

- 1 = 4px
- 2 = 8px
- 4 = 16px
- 6 = 24px
- 8 = 32px

### 圆角系统

- sm = 4px
- DEFAULT = 8px
- md = 12px
- lg = 16px
- xl = 24px

## 常用命令

### 开发

```bash
# 启动开发服务器
npm run dev

# 类型检查
npm run type-check

# 代码检查
npm run lint
```

### 构建

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

### 清理

```bash
# 清理依赖和缓存
rm -rf node_modules .next
npm install
```

## 下一步

1. **查看演示页面**：访问 `/demo` 查看所有组件示例
2. **阅读开发规范**：查看 `CONVENTIONS.md` 了解代码规范
3. **开始开发**：创建你的第一个组件或页面
4. **参考文档**：查看 `README.md` 了解更多信息

## 故障排除

### 端口被占用

```bash
# 查找占用 3000 端口的进程
lsof -i :3000

# 杀死进程
kill -9 <PID>

# 或使用其他端口
PORT=3001 npm run dev
```

### 依赖安装失败

```bash
# 清除缓存
npm cache clean --force

# 删除 node_modules
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### TypeScript 错误

```bash
# 删除 TypeScript 缓存
rm -rf .next tsconfig.tsbuildinfo

# 重新启动开发服务器
npm run dev
```

### Tailwind CSS 样式不生效

1. 确保在 `globals.css` 中导入了 Tailwind 指令
2. 检查 `tailwind.config.ts` 中的 `content` 路径
3. 重启开发服务器

## 技术支持

如遇到问题，请：

1. 查看 [Next.js 文档](https://nextjs.org/docs)
2. 查看 [Tailwind CSS 文档](https://tailwindcss.com/docs)
3. 查看 [MUI Base UI 文档](https://mui.com/base-ui/)
4. 联系团队成员

## 更新日志

### 2025-10-06
- 初始化项目
- 配置 Next.js 14 + Tailwind CSS + Base UI
- 创建 Button 和 Input 组件
- 添加演示页面和文档
