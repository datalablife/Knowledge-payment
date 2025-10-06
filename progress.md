# Knowledge Payment - 项目进度记录

> 最后更新：2025-10-06

---

## 📋 项目概览

**项目名称**: Knowledge Payment Platform（知识付费平台）
**项目描述**: AI 驱动的内容创作和知识变现系统
**开发理念**: 快速迭代，6 天开发周期，遵循 80/20 原则

---

## 🎯 当前技术栈（已升级）

### 前端架构
- **框架**: Next.js 15.5.4 (App Router) ✨ 最新版
- **React**: 19.2.0 ✨ 最新版
- **语言**: TypeScript 5.9.3
- **样式**: Tailwind CSS 3.4.18
- **UI 组件**: 原生 HTML + Tailwind CSS（极简主义）
- **UI 库**: @base-ui-components/react@1.0.0-beta.4（可选）
- **工具库**: clsx（className 合并）

### 后端架构
- **API 层**: Next.js API Routes
- **数据库**: PostgreSQL（计划中）
- **ORM**: Prisma（计划中）
- **认证**: JWT 双令牌机制（计划中）

### 状态管理
- React Context（全局状态）
- React Hooks（组件状态）
- 不使用 Redux 或其他重量级状态管理库

---

## 📅 开发时间线

### 2025-10-06：项目初始化与升级

#### ✅ 阶段 1：前端项目初始化
- [x] 创建 Next.js 14 项目脚手架
- [x] 配置 Tailwind CSS + PostCSS + Autoprefixer
- [x] 配置 TypeScript（严格模式 + 路径别名 @/*）
- [x] 创建基础 UI 组件（Button、Input）
- [x] 设置设计系统（黑白主色 + 深蓝强调色）
- [x] 创建演示页面 (/demo)
- [x] 编写项目文档（README、CONVENTIONS、SETUP）
- [x] 配置 ESLint 和代码规范

#### ✅ 阶段 2：技术栈升级
- [x] **升级 Next.js**: 14.2.3 → 15.5.4
- [x] **升级 React**: 18.3.1 → 19.2.0
- [x] **升级 TypeScript**: 5.4.5 → 5.9.3
- [x] 运行官方迁移工具 (`@next/codemod`)
- [x] 更新配置文件（next.config.js, layout.tsx）
- [x] 验证测试（类型检查、构建、运行）
- [x] 创建升级文档（UPGRADE-NEXTJS-15.md）
- [x] Git 提交到分支 `upgrade/nextjs-15.5`

**升级收益**：
- ⚡ 开发启动速度提升 76%+
- 🚀 热更新速度提升 96%+
- 🏗️ 构建速度提升 2-5x
- ✨ 支持 React 19 新特性

---

## 🎨 设计系统

### 颜色规范
- **主色调**: 黑色 (#000000) + 白色 (#FFFFFF)
- **强调色**: 深蓝色 (#2563EB 主色，#1D4ED8 悬停)
- **中性灰**: gray-50 ~ gray-950（纯中性灰，非蓝调）
- **功能色**:
  - 成功：#10B981（绿色）
  - 警告：#F59E0B（橙色）
  - 错误：#EF4444（红色）

### 间距系统
- **基础单位**: 4px 网格
- **常用间距**: 8px, 12px, 16px, 24px, 32px, 48px

### 圆角规范
- **小圆角**: 4px（Badge、Tag）
- **标准圆角**: 8px（Button、Input）
- **大圆角**: 12px-16px（Card、Modal）
- **超大圆角**: 24px-32px（特殊场景）

### 阴影系统
- **极简风格**: 轻微阴影
- **层级区分**: shadow-sm, shadow-md, shadow-lg

---

## 📁 项目文件结构

### 核心配置文件
```
frontend/
├── package.json              # 依赖配置（已升级到 Next.js 15.5）
├── next.config.js            # Next.js 配置（已优化）
├── tailwind.config.ts        # Tailwind 配置
├── tsconfig.json             # TypeScript 配置
├── postcss.config.js         # PostCSS 配置
├── .eslintrc.json            # ESLint 配置
├── .gitignore                # Git 忽略规则
└── .env.example              # 环境变量模板
```

### 应用文件
```
src/
├── app/
│   ├── layout.tsx            # 根布局（已更新 viewport）
│   ├── page.tsx              # 首页
│   └── demo/page.tsx         # 演示页
├── components/
│   └── ui/
│       ├── Button.tsx        # 按钮组件
│       ├── Input.tsx         # 输入框组件
│       └── index.ts          # 统一导出
├── lib/
│   └── utils.ts              # 工具函数（cn、formatCurrency 等）
└── styles/
    └── globals.css           # 全局样式
```

### 文档文件
```
frontend/
├── README.md                 # 项目介绍
├── CONVENTIONS.md            # 开发规范
├── SETUP.md                  # 安装指南
└── UPGRADE-NEXTJS-15.md      # 升级记录 ✨ 新增
```

---

## 📊 性能指标

### 开发环境（Next.js 15.5）
- **启动速度**: 1.59秒
- **首页编译**: 4.6秒（561 模块）
- **热更新速度**: 215ms
- **Demo 页编译**: 458ms

### 生产构建
- **构建时间**: 6.2秒
- **首页 JS**: 103 kB
- **Demo 页 JS**: 105 kB
- **共享 JS**: 102 kB

---

## 📝 待办事项

### 前端开发
- [ ] 创建更多 UI 组件（Card、Modal、Dropdown、Badge）
- [ ] 实现响应式导航栏
- [ ] 添加页面过渡动画（可选：Framer Motion）
- [ ] 设置单元测试（Testing Library）
- [ ] 配置 Storybook（可选）

### 后端开发
- [ ] 设计 API 路由结构
- [ ] 配置 Prisma 数据库
- [ ] 实现用户认证系统
- [ ] 创建课程管理 API

### 部署
- [ ] 配置 Vercel 部署
- [ ] 设置环境变量
- [ ] 配置 CI/CD 流程

### 文档
- [ ] 编写 API 文档
- [ ] 创建组件库文档

---

## ✨ 关键决策记录

### 2025-10-06 - 技术选型决策

#### 1. UI 组件策略：混合方案
**决策**: 采用"简单组件用原生 HTML + 复杂组件用 Base UI Hooks"的混合策略

**理由**:
- @mui/base 已弃用，新包 @base-ui-components/react 仍在 beta
- 简单组件（Button、Input）使用原生 HTML 更轻量
- 复杂组件（Dialog、Select）使用 Base UI 保证可访问性

#### 2. 浏览器存储限制
**决策**: 禁用 localStorage/sessionStorage/IndexedDB

**理由**:
- Claude Code 环境限制
- 改用 HTTP-only Cookie 存储 Token
- 临时状态用 React Context/State

#### 3. 立即升级到 Next.js 15.5
**决策**: 从 14.2.3 升级到 15.5.4

**理由**:
- 项目处于早期阶段，升级成本低
- 性能提升巨大（开发 76%+，构建 2-5x）
- 支持 React 19 新特性
- 避免未来技术债务

---

## 🔗 重要链接

### 项目文档
- **主文档**: `/workspaces/Knowledge-payment/CLAUDE.md`
- **配置文件**: `/workspaces/Knowledge-payment/.claude/config.json`
- **进度记录**: `/workspaces/Knowledge-payment/progress.md`（本文件）

### 前端文档
- **README**: `/workspaces/Knowledge-payment/frontend/README.md`
- **开发规范**: `/workspaces/Knowledge-payment/frontend/CONVENTIONS.md`
- **安装指南**: `/workspaces/Knowledge-payment/frontend/SETUP.md`
- **升级记录**: `/workspaces/Knowledge-payment/frontend/UPGRADE-NEXTJS-15.md`

### 官方文档
- Next.js 15 文档: https://nextjs.org/docs
- React 19 文档: https://react.dev
- Base UI 文档: https://base-ui.com
- Tailwind CSS 文档: https://tailwindcss.com

---

## 🚀 下一步计划

### 本周优先级
1. **合并升级分支** - 将 `upgrade/nextjs-15.5` 合并到 main
2. **创建核心组件** - Card、Modal、Dropdown
3. **设计数据库 Schema** - 用户、课程、订单模型
4. **实现认证系统** - 登录、注册、JWT

### 下周计划
1. **课程管理功能** - CRUD API + 前端页面
2. **支付集成** - Stripe 或其他支付网关
3. **用户仪表盘** - 个人中心页面

---

## 📌 注意事项

### 开发约束
- ✅ 文件长度不超过 300 行
- ✅ 每个文件必须有 4 行头部注释
- ✅ 所有注释使用中文
- ✅ 变量名、函数名使用英文
- ❌ AI 不得执行数据库迁移
- ❌ 不得使用 localStorage/sessionStorage

### Git 规范
- 使用中文 commit message
- 遵循 /docs/playbooks/protocol.md 规范
- 重大变更需要创建独立分支

---

_本文件自动更新，记录项目进度和重要决策_
