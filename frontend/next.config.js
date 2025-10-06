// /workspaces/Knowledge-payment/frontend/next.config.js
// Next.js 配置文件
// 配置应用的核心设置，包括编译选项、路由规则和优化策略
// RELEVANT FILES: package.json, tailwind.config.ts, src/app/layout.tsx

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 启用严格模式以帮助识别潜在问题
  reactStrictMode: true,

  // 编译器配置
  compiler: {
    // 移除 console.log (仅在生产环境)
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },

  // TypeScript 配置
  typescript: {
    // 在生产构建时进行类型检查
    ignoreBuildErrors: false,
  },

  // ESLint 配置
  eslint: {
    // 在构建时运行 ESLint
    ignoreDuringBuilds: false,
  },
}

module.exports = nextConfig
