// ═══════════════════════════════════════════════════════════
// Mock Data — 图标测试页面数据源
// 涵盖：菜单数据、操作按钮数据、设备状态、尺寸、色彩、IconPlus 数据
// ═══════════════════════════════════════════════════════════

// ── 菜单数据（数据驱动用法演示：icon 字段从数据中引用）──
export const menuItems = [
  { key: "home", icon: "house", label: "首页" },
  { key: "devices", icon: "server", label: "设备管理" },
  { key: "alarms", icon: "bell", label: "告警中心" },
  { key: "charts", icon: "chart-column", label: "数据报表" },
  { key: "security", icon: "shield-check", label: "安全审计" },
  { key: "settings", icon: "settings", label: "系统设置" },
];

// ── 操作按钮数据（循环 map 渲染按钮列表）──
export const actionButtons = [
  { icon: "search", label: "查询", type: "primary" },
  { icon: "refresh-cw", label: "刷新", type: "default" },
  { icon: "download", label: "导出", type: "default" },
  { icon: "upload", label: "导入", type: "default" },
  { icon: "pencil", label: "编辑", type: "default" },
  { icon: "trash-2", label: "删除", type: "danger" },
];

// ── 设备状态数据（条件渲染演示：根据 status 字段渲染不同图标）──
export const deviceStatusList = [
  { name: "核心交换机-01", status: "online", ip: "10.0.0.1" },
  { name: "边缘路由器-02", status: "offline", ip: "10.0.0.2" },
  { name: "数据库服务器-A", status: "warning", ip: "10.0.0.3" },
  { name: "应用服务器-B", status: "online", ip: "10.0.0.4" },
  { name: "存储阵列-C", status: "error", ip: "10.0.0.5" },
  { name: "负载均衡器-D", status: "online", ip: "10.0.0.6" },
  { name: "防火墙-E", status: "maintenance", ip: "10.0.0.7" },
  { name: "日志服务器-F", status: "offline", ip: "10.0.0.8" },
];

// ── 图标尺寸参考 ──
export const iconSizes = [
  { label: "12px", value: "0.75rem" },
  { label: "14px", value: "0.875rem" },
  { label: "16px", value: "1rem" },
  { label: "20px", value: "1.25rem" },
  { label: "24px", value: "1.5rem" },
  { label: "32px", value: "2rem" },
  { label: "48px", value: "3rem" },
];

// ── 语义色彩（颜色继承演示）──
export const functionalColors = [
  { label: "默认文字", token: "var(--on-surface)" },
  { label: "主色", token: "var(--primary)" },
  { label: "成功", token: "var(--success)" },
  { label: "错误", token: "var(--error)" },
  { label: "警告", token: "var(--warning)" },
  { label: "信息", token: "var(--info)" },
  { label: "次要文字", token: "var(--on-surface-variant)" },
];

// ── IconPlus 在线图标数据（循环 map 渲染）──
export const iconPlusIcons = [
  { name: "setting-network", label: "网络设置" },
  { name: "user", label: "用户" },
  { name: "home", label: "首页" },
  { name: "search", label: "搜索" },
  { name: "bell", label: "通知" },
  { name: "mail", label: "邮件" },
  { name: "phone", label: "电话" },
  { name: "calendar", label: "日历" },
  { name: "camera", label: "相机" },
  { name: "download", label: "下载" },
  { name: "upload", label: "上传" },
  { name: "lock", label: "锁定" },
  { name: "cloud", label: "云" },
  { name: "database", label: "数据库" },
  { name: "shield", label: "盾牌" },
  { name: "chart", label: "图表" },
];

// ── IconPlus variant 选项 ──
export const iconPlusVariants = [
  { variant: "lined", label: "线性" },
  { variant: "filled", label: "填充" },
  { variant: "two-tone", label: "双色" },
  { variant: "circle", label: "圆形底" },
  { variant: "square", label: "方形底" },
];

// ── IconPlus 显式色彩演示数据 ──
export const iconPlusColors = [
  { color: "#0067D1", label: "主色" },
  { color: "#09AA71", label: "成功" },
  { color: "#E02128", label: "错误" },
  { color: "#FCC800", label: "警告" },
  { color: "#2070F3", label: "信息" },
];
