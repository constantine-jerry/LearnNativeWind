# LearnNativeWind

React Native + NativeWind (Tailwind CSS) 学习项目。

## 技术栈

- React Native 0.76.3 + TypeScript
- NativeWind v2（基于 Tailwind CSS 3.2.7）
- Babel 插件: `nativewind/babel`

## 常用命令

```bash
yarn ios              # 运行 iOS
yarn android          # 运行 Android
yarn start            # 启动 Metro bundler
yarn test             # 运行 Jest 测试
yarn lint             # ESLint 检查
```

## 项目结构

- `App.tsx` — 应用入口组件
- `tailwind.config.js` — Tailwind 配置，扫描 `./App.{js,jsx,ts,tsx}` 和 `./src/**/*`
- `babel.config.js` — Babel 配置，包含 `nativewind/babel` 插件
- `nativewind-env.d.ts` — NativeWind 类型声明

## 开发规范

- 包管理使用 **yarn**，不要使用 npm
- 样式优先使用 NativeWind 的 `className`，避免 inline `style`
- 新组件放在 `src/` 目录下
