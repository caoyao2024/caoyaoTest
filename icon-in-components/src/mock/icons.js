// Layer 2 — 图标在组件中的用法：Lucide(Icon) 与 icon+(IconPlus) 对照样本数据
// IconPlus 名称由用户提供，原样传入 name（运行时在线 fetch）。

// 用户提供的 icon+ 关键词
export const ICONPLUS_NAMES = [
  "ic_public_heat_map",
  "ic_public_alert_history",
  "ic_public_serve",
  "ic_public_deep_thinking",
  "ic_public_reset_password",
  "ic_public_batch_deletion",
  "ic_public_checkbox",
];

// Button：icon prop
export const BTN_LUCIDE = [
  { icon: "plus", label: "新建" },
  { icon: "download", label: "导出" },
  { icon: "search", label: "查询" },
];
export const BTN_ICONPLUS = [
  { name: "ic_public_batch_deletion", label: "批量删除" },
  { name: "ic_public_reset_password", label: "重置密码" },
  { name: "ic_public_deep_thinking", label: "智能分析" },
];

// Menu 侧边导航：一级项 icon
export const NAV_LUCIDE = [
  { key: "lc-dashboard", icon: "layout-dashboard", label: "总览" },
  { key: "lc-server", icon: "server", label: "设备管理" },
  { key: "lc-shield", icon: "shield", label: "安全审计" },
  { key: "lc-settings", icon: "settings", label: "系统设置" },
];
export const NAV_ICONPLUS = [
  { key: "op-heatmap", name: "ic_public_heat_map", label: "热力图" },
  { key: "op-alert", name: "ic_public_alert_history", label: "告警历史" },
  { key: "op-serve", name: "ic_public_serve", label: "服务节点" },
  { key: "op-think", name: "ic_public_deep_thinking", label: "智能分析" },
];

// Tag：图标写在 children
export const TAG_LUCIDE = [
  { color: "success", icon: "circle-check", label: "运行中" },
  { color: "warning", icon: "triangle-alert", label: "告警" },
  { color: "error", icon: "circle-x", label: "故障" },
  { color: "processing", icon: "info", label: "维护中" },
];
export const TAG_ICONPLUS = [
  { color: "success", name: "ic_public_serve", label: "服务正常" },
  { color: "warning", name: "ic_public_alert_history", label: "告警历史" },
  { color: "error", name: "ic_public_batch_deletion", label: "待删除" },
  { color: "default", name: "ic_public_checkbox", label: "勾选项" },
];

// Dropdown 菜单项图标
export const DROP_LUCIDE = [
  { key: "lc-edit", icon: "pencil", label: "编辑" },
  { key: "lc-copy", icon: "copy", label: "复制" },
  { key: "lc-export", icon: "download", label: "导出" },
];
export const DROP_ICONPLUS = [
  { key: "op-reset", name: "ic_public_reset_password", label: "重置密码" },
  { key: "op-batch", name: "ic_public_batch_deletion", label: "批量删除" },
  { key: "op-check", name: "ic_public_checkbox", label: "勾选配置" },
];

// 图标 + 文字行内组合
export const INLINE_LUCIDE = [
  { icon: "plus", label: "新建", trailing: false },
  { icon: "funnel", label: "筛选", trailing: false },
  { icon: "chevron-down", label: "更多", trailing: true },
  { icon: "arrow-right", label: "下一步", trailing: true },
];
export const INLINE_ICONPLUS = [
  { name: "ic_public_serve", label: "服务节点", trailing: false },
  { name: "ic_public_deep_thinking", label: "智能分析", trailing: false },
  { name: "ic_public_heat_map", label: "热力图", trailing: true },
  { name: "ic_public_alert_history", label: "告警历史", trailing: true },
];
