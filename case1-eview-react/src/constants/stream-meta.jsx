import { IconPlusIcBpitTargetPageDisplay, IconPlusIcCarLayers, IconPlusIcCarRadar1, IconPlusIcDigitalPowerDpDocText, IconPlusIcDigitalPowerHumidity, IconPlusIcIctMoveUpAndDown, IconPlusIcPublicAlert, IconPlusIcPublicClipboard, IconPlusIcPublicDashboard, IconPlusIcPublicFlash, IconPlusIcPublicHeartWaveform } from '@hui/icon-plus';
// Layer: constants — 事件流页面枚举与配置

// 事件级别（紧急=error、重要=warning、一般=info 语义）
export const LEVEL_MAP = {
  critical: { label: "紧急", color: "error" },
  major: { label: "重要", color: "warning" },
  minor: { label: "一般", color: "processing" },
};

// 流控制条级别切换（Segmented）
export const LEVEL_SEGMENT_OPTIONS = [
  { label: "全部", value: "all" },
  { label: "紧急", value: "critical" },
  { label: "重要", value: "major" },
  { label: "一般", value: "minor" },
];

// 事件类型（6 种）
export const TYPE_MAP = {
  surfaceSettlement: { label: "地表沉降", icon: <IconPlusIcDigitalPowerHumidity iconSize="0.75rem" iconColor={['currentcolor']} />, unit: "mm", metricName: "累计沉降量", category: "人工监测" },
  axisDeviation: { label: "轴线偏差", icon: <IconPlusIcIctMoveUpAndDown iconSize="0.75rem" iconColor={['currentcolor']} />, unit: "mm", metricName: "轴线垂直偏差", category: "自动监测" },
  tunnelConvergence: { label: "隧道收敛", icon: <IconPlusIcBpitTargetPageDisplay iconSize="0.75rem" iconColor={['currentcolor']} />, unit: "mm", metricName: "收敛变形量", category: "自动监测" },
  thrustAnomaly: { label: "推力异常", icon: <IconPlusIcPublicFlash iconSize="0.75rem" iconColor={['currentcolor']} />, unit: "kN", metricName: "总推力", category: "盾构机参数" },
  chamberPressure: { label: "土仓压力异常", icon: <IconPlusIcPublicDashboard iconSize="0.75rem" iconColor={['currentcolor']} />, unit: "bar", metricName: "土仓压力", category: "盾构机参数" },
  groutingAnomaly: { label: "注浆量异常", icon: <IconPlusIcCarLayers iconSize="0.75rem" iconColor={['currentcolor']} />, unit: "m³/环", metricName: "同步注浆量", category: "盾构机参数" },
};

export const DEFAULT_FILTER_TYPES = Object.keys(TYPE_MAP);

// 处置状态（3 种）
export const STATUS_MAP = {
  pending: { label: "待确认", color: "gold" },
  confirmed: { label: "已确认", color: "cyan" },
  disposed: { label: "已处置", color: "green" },
};

// 顶部主导航（原生 nav 自写，Menu.md 规范）
export const NAV_ITEMS = [
  { key: "monitor", label: "监测", icon: <IconPlusIcPublicHeartWaveform iconSize="0.875rem" iconColor={['currentcolor']} /> },
  { key: "shield", label: "盾构", icon: <IconPlusIcCarRadar1 iconSize="0.875rem" iconColor={['currentcolor']} /> },
  { key: "risk", label: "风险", icon: <IconPlusIcPublicAlert iconSize="0.875rem" iconColor={['currentcolor']} /> },
  { key: "patrol", label: "巡检", icon: <IconPlusIcPublicClipboard iconSize="0.875rem" iconColor={['currentcolor']} /> },
  { key: "report", label: "报表", icon: <IconPlusIcDigitalPowerDpDocText iconSize="0.875rem" iconColor={['currentcolor']} /> },
];

// 线路与区间
export const LINE_OPTIONS = [
  { value: "line6", label: "地铁 6 号线" },
  { value: "line5", label: "地铁 5 号线" },
];

export const SECTION_MAP = {
  line6: ["科园站—云谷站", "云谷站—东湖站", "滨江站—科园站"],
  line5: ["环湖站—竹园站", "竹园站—锦城站"],
};

// 处置措施单选（DisposalPanel）
export const MEASURE_OPTIONS = ["继续掘进", "降低推力", "停机检查", "注浆加固", "地面排查"];

// 责任人下拉
export const OWNER_OPTIONS = ["李明哲", "王振宇", "陈思远", "赵鸿飞", "周雅雯", "第三方监测-刘工"];

// 环号范围
export const RING_RANGE_OPTIONS = [
  { value: "all", label: "全部环号" },
  { value: "low", label: "1270 环以下" },
  { value: "mid", label: "1270 – 1282 环" },
  { value: "high", label: "1282 环以上" },
];

export const RING_RANGE_MAP = {
  all: null,
  low: { min: 0, max: 1269.5 },
  mid: { min: 1270, max: 1282.5 },
  high: { min: 1283, max: 99999 },
};

// 流内聚合测点（同一测点连续事件聚合）
export const AGGREGATE_POINT_ID = "SL-06-02";
