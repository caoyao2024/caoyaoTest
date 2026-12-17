# 图标用法指南

> 本项目由 ict-coder skill 生成。

展示 Icon 组件在各组件场景中的用法与用途（基础调用、尺寸规范、颜色继承、可点击图标、图标+文字、antd Button/Input/Menu/Tag/Tooltip/Dropdown/Breadcrumb 搭配、状态指示、空状态/加载、PNG 资源），而非枚举图标种类。

## 开发流程

在 README 所在目录运行以下命令。

1. 修改 `app.jsx` 或 `src/` 下的源码
2. 重新构建：运行 ict-coder skill 的 `build.mjs --dir [工程目录]`（skill 目录因人而异）
3. 验证构建：运行 ict-coder skill 的 `verify-build.mjs --dir [工程目录]`
4. 刷新浏览器查看效果（构建产物：`[工程目录]/index.page.html`，双击打开或刷新已打开的页面）

## 目录结构

```
icon-usage-guide/
├── app.jsx              页面入口（Provider + 根容器组装 + 各章节组装）
├── src/
│   ├── views/page-header/       页头（标题 + 暗色切换图标）
│   ├── views/side-nav-demo/     侧边导航 Menu 图标演示
│   ├── components/section-card/ 章节卡片容器
│   ├── mock/icons.js            用法场景样本数据
│   └── context.jsx              全局状态（暗色切换 + 声明式 toast）
├── public/              共享资产（React/antd/Babel 运行时 + token CSS + Lucide SVG）
└── index.page.html      构建产物（自动生成，勿手改）
```

## 关键约定

- **先读 skill 再开发**：本工程基于 ict-coder skill 体系，首次工作前请阅读 skill 的 SKILL.md（组件规范、token 体系、禁用规则）
- **只改源码，不改产物**：修改 `src/` 或 `app.jsx` 后必须重新 build，禁止直接编辑 `index.page.html`
- **图标用 `<Icon src="./public/uploads/icons/{lucide-name}.svg" size="rem" />`**，文件名为 Lucide 图标名，构建时自动生成；禁止 `@ant-design/icons`
- **不要修改**：`public/library/`、`public/style/`、`public/shared/`
- **禁用属性/功能的兜底**：一律用原生 HTML + CSS 自行实现，不杜撰 props、不加第三方库
- **init.mjs 只跑一次**：修改会话中不要重新执行 init
