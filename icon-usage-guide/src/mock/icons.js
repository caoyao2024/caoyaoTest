// Layer 2 — 图标用法展示页的 mock 数据
// 不枚举图标种类，只提供"用法场景"所需的样本数据

// S2 尺寸规范：推荐 rem 尺寸刻度
export const SIZE_SCALE = [
  { rem: "0.75rem", px: 12 },
  { rem: "0.875rem", px: 14 },
  { rem: "1rem", px: 16 },
  { rem: "1.25rem", px: 20 },
  { rem: "1.5rem", px: 24 },
  { rem: "2rem", px: 32 },
  { rem: "2.5rem", px: 40 },
  { rem: "3rem", px: 48 },
];

// S3 颜色继承：同一图标在不同语义色下（currentColor 跟随父元素 color）
export const COLOR_TOKENS = [
  { label: "on-surface", token: "var(--on-surface)" },
  { label: "primary", token: "var(--primary)" },
  { label: "success", token: "var(--success)" },
  { label: "warning", token: "var(--warning)" },
  { label: "critical", token: "var(--critical)" },
  { label: "error", token: "var(--error)" },
  { label: "info", token: "var(--info)" },
  { label: "on-surface-variant", token: "var(--on-surface-variant)" },
];

// S8 侧边导航：一级项带图标，二级子项不带图标
export const SIDE_NAV_ITEMS = [
  { key: "dashboard", icon: "layout-dashboard", label: "总览" },
  {
    key: "device",
    icon: "server",
    label: "设备管理",
    children: [
      { key: "host", label: "主机" },
      { key: "network", label: "网络设备" },
      { key: "storage", label: "存储设备" },
    ],
  },
  { key: "monitor", icon: "hard-drive", label: "监控中心" },
  { key: "alarm", icon: "bell", label: "告警管理" },
  { key: "security", icon: "shield", label: "安全审计" },
  { key: "settings", icon: "settings", label: "系统设置" },
];

// S9 Tag 状态图标
export const STATUS_TAGS = [
  { color: "success", icon: "circle-check", label: "运行中" },
  { color: "warning", icon: "triangle-alert", label: "告警" },
  { color: "error", icon: "circle-x", label: "故障" },
  { color: "processing", icon: "info", label: "维护中" },
  { color: "default", icon: "circle-alert", label: "未知" },
];

// S9 分类标签
export const CATEGORY_TAGS = [
  { icon: "server", label: "主机" },
  { icon: "hard-drive", label: "存储" },
  { icon: "wifi", label: "网络" },
  { icon: "database", label: "数据库" },
  { icon: "cloud", label: "云资源" },
];

// S13 状态指示：大图标强调块
export const STATUS_BLOCKS = [
  { icon: "circle-check-big", label: "操作成功", desc: "配置已生效", token: "success" },
  { icon: "triangle-alert", label: "需要注意", desc: "2 项配置待确认", token: "warning" },
  { icon: "circle-x", label: "操作失败", desc: "连接超时，请重试", token: "error" },
  { icon: "info", label: "提示信息", desc: "新版本可用", token: "info" },
];

// S11 Dropdown 操作菜单
export const ROW_ACTIONS = [
  { key: "edit", icon: "pencil", label: "编辑" },
  { key: "copy", icon: "copy", label: "复制" },
  { key: "export", icon: "download", label: "导出" },
  { key: "delete", icon: "trash-2", label: "删除" },
];

// S16 icon+ 在线图标（IconPlus）—— 用户提供的 icon+ 关键词，原样传入 name
export const ICONPLUS_NAMES = [
  "ic_public_heat_map",
  "ic_public_alert_history",
  "ic_public_serve",
  "ic_public_deep_thinking",
  "ic_public_reset_password",
  "ic_public_batch_deletion",
  "ic_public_checkbox",
];

// IconPlus 变体
export const ICONPLUS_VARIANTS = [
  { variant: "lined", label: "lined" },
  { variant: "filled", label: "filled" },
  { variant: "two-tone", label: "two-tone" },
  { variant: "circle", label: "circle" },
  { variant: "square", label: "square" },
];

// IconPlus 显式语义色（6 位 hex）
export const ICONPLUS_COLORS = [
  { color: "#0067D1", label: "primary #0067D1" },
  { color: "#09AA71", label: "success #09AA71" },
  { color: "#E02128", label: "error #E02128" },
  { color: "#F4840C", label: "critical #F4840C" },
  { color: "#2070F3", label: "info #2070F3" },
];

// IconPlus 用于侧边导航
export const ICONPLUS_NAV = [
  { key: "op-heatmap", name: "ic_public_heat_map", label: "热力图" },
  { key: "op-alert", name: "ic_public_alert_history", label: "告警历史" },
  { key: "op-serve", name: "ic_public_serve", label: "服务节点" },
  { key: "op-think", name: "ic_public_deep_thinking", label: "智能分析" },
];

// IconPlus 用于 Dropdown 操作菜单
export const ICONPLUS_ACTIONS = [
  { key: "op-reset", name: "ic_public_reset_password", label: "重置密码" },
  { key: "op-batch", name: "ic_public_batch_deletion", label: "批量删除" },
  { key: "op-checkbox", name: "ic_public_checkbox", label: "勾选配置" },
];
