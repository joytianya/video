# 视频平台

一个现代化的视频上传和观看平台，使用 React + TypeScript + Vite 构建。

## 功能特性

- 🎥 **视频上传** - 支持拖拽上传，多种视频格式
- 📺 **视频播放** - 自定义视频播放器，支持全屏、音量控制
- 👤 **用户认证** - 登录/注册系统
- 🎨 **现代UI** - 基于 Tailwind CSS 的响应式设计
- 📱 **移动端友好** - 完全响应式布局

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **路由**: React Router DOM
- **图标**: Lucide React
- **状态管理**: React Context

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Layout.tsx      # 主布局组件
│   └── ProtectedRoute.tsx # 路由保护组件
├── contexts/           # React Context
│   ├── AuthContext.tsx # 用户认证状态
│   └── VideoContext.tsx # 视频数据状态
├── pages/             # 页面组件
│   ├── Login.tsx      # 登录页面
│   ├── Register.tsx   # 注册页面
│   ├── Home.tsx       # 首页
│   ├── Upload.tsx     # 上传页面
│   └── VideoPlayer.tsx # 视频播放页面
├── App.tsx            # 主应用组件
├── main.tsx           # 应用入口
└── index.css          # 全局样式
```

## 功能说明

### 用户认证
- 支持用户注册和登录
- 测试账户：`admin@example.com` / `password`
- 使用本地存储保存用户状态

### 视频上传
- 支持拖拽上传
- 文件格式验证（视频文件）
- 文件大小限制（100MB）
- 实时预览功能

### 视频播放
- 自定义播放器控件
- 进度条拖拽
- 音量控制
- 全屏播放
- 点赞和分享功能

### 响应式设计
- 移动端适配
- 现代化UI设计
- 流畅的动画效果

## 开发说明

### 添加新功能
1. 在 `src/components/` 中创建可复用组件
2. 在 `src/pages/` 中创建页面组件
3. 在 `src/contexts/` 中管理全局状态
4. 在 `src/App.tsx` 中添加路由

### 样式定制
- 使用 Tailwind CSS 类名
- 在 `tailwind.config.js` 中自定义主题
- 在 `src/index.css` 中添加全局样式

## 部署

### 构建生产版本
```bash
npm run build
```

构建文件将生成在 `dist/` 目录中。

### 部署到静态托管服务
可以将 `dist/` 目录部署到任何静态托管服务，如：
- Vercel
- Netlify
- GitHub Pages
- 阿里云 OSS
- 腾讯云 COS

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License
