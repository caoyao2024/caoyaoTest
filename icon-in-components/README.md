# 组件中的图标用法

> 本项目由 ict-coder skill 生成。

只展示图标"在 antd 组件中"的用法，每个组件给出 Lucide（`Icon`）与 icon+（`IconPlus`）对照示例。覆盖 Button / Input / Menu / Tag / Tooltip / Dropdown / Breadcrumb / 图标+文字组合 / 可点击图标 共 9 类场景。IconPlus 使用用户提供的图标名（`ic_public_*`），运行时在线 fetch。

## 开发流程

在 README 所在目录运行以下命令。

1. 修改 `app.jsx` 或 `src/` 下的源码
2. 重新构建：运行 ict-coder skill 的 `build.mjs --dir [工程目录]`（skill 目录因人而异）
3. 验证构建：运行 ict-coder skill 的 `verify-build.mjs --dir [工程目录]`
4. 刷新浏览器查看效果（构建产物：`[工程目录]/index.page.html`，双击打开或刷新已打开的页面）

## 目录结构

```
icon-in-components/
├── app.jsx              页面入口（Provider + 根容器 + 各组件章节组装）
├── src/
│   ├── views/page-header/       页头（标题 + 暗色切换图标）
│   ├── components/section-card/ 章节卡片容器 + 对照行样式
│   ├── mock/icons.js            Lucide / IconPlus 对照样本数据
│   └── context.jsx              全局状态（暗色切换 + 声明式 toast）
├── public/              共享资产（React/antd/Babel 运行时 + token CSS + Lucide SVG + icon+ 在线组件）
└── index.page.html      构建产物（自动生成，勿手改）
```

## 关键约定

- **先读 skill 再开发**：本工程基于 ict-coder skill 体系，首次工作前请阅读 skill 的 SKILL.md（组件规范、token 体系、禁用规则）
- **只改源码，不改产物**：修改 `src/` 或 `app.jsx` 后必须重新 build，禁止直接编辑 `index.page.html`
- **Lucide 用 `<Icon src="./public/uploads/icons/{name}.svg" size="rem" />`**，文件名为 Lucide 图标名，构建时自动生成
- **icon+ 用 `<IconPlus name="{关键词}" size="rem" />`**，仅用户明确要求时使用，运行时在线 fetch（需内网/华为图标库访问）
- **不要修改**：`public/library/`、`public/style/`、`public/shared/`
- **禁用属性/功能的兜底**：一律用原生 HTML + CSS 自行实现，不杜撰 props、不加第三方库
- **init.mjs 只跑一次**：修改会话中不要重新执行 init
