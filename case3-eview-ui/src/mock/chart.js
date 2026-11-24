// Layer 2: 图表 mock 数据（8 类图表）
export const BAR_STATION_DATA = [
  { 电站: "华北风电场", 月发电量: 320 },
  { 电站: "华东光伏站", 月发电量: 286 },
  { 电站: "华南储能站", 月发电量: 154 },
  { 电站: "西南水电群", 月发电量: 412 },
  { 电站: "西北光热站", 月发电量: 98 },
  { 电站: "华中风电群", 月发电量: 265 },
];

export const LINE_TREND_DATA = [
  { 月份: "1月", 实际: 242, 计划: 260 },
  { 月份: "2月", 实际: 268, 计划: 265 },
  { 月份: "3月", 实际: 251, 计划: 270 },
  { 月份: "4月", 实际: 289, 计划: 275 },
  { 月份: "5月", 实际: 305, 计划: 280 },
  { 月份: "6月", 实际: 318, 计划: 285 },
  { 月份: "7月", 实际: 296, 计划: 290 },
  { 月份: "8月", 实际: 312, 计划: 295 },
  { 月份: "9月", 实际: 330, 计划: 300 },
  { 月份: "10月", 实际: 348, 计划: 310 },
  { 月份: "11月", 实际: 331, 计划: 315 },
  { 月份: "12月", 实际: 359, 计划: 320 },
];

export const PIE_STATUS_DATA = [
  { name: "运行中", value: 62 },
  { name: "告警", value: 18 },
  { name: "待机", value: 12 },
  { name: "维护", value: 9 },
  { name: "离线", value: 25 },
];

export const HILL_RANK_DATA = [
  { name: "华北风电场", value: 1250 },
  { name: "华东光伏站", value: 840 },
  { name: "华南储能站", value: 620 },
  { name: "西南水电群", value: 498 },
  { name: "华中风电群", value: 366 },
];

export const JADEJUE_SHARE_DATA = [
  { name: "风电", value: 46 },
  { name: "光伏", value: 28 },
  { name: "储能", value: 16 },
  { name: "充电网", value: 10 },
];

export const RADAR_COMPARE_DATA = {
  本期: { 发电效率: 88, 设备可靠: 92, 运维响应: 76, 能耗控制: 81, 安全合规: 95 },
  去年同期: { 发电效率: 79, 设备可靠: 85, 运维响应: 70, 能耗控制: 74, 安全合规: 90 },
};

export const PROCESS_RANK_DATA = [
  { name: "风机 FW-09", value: 92 },
  { name: "逆变器 A12", value: 80 },
  { name: "汇流箱 C04", value: 65 },
];

export const STACK_PROCESS_DATA = [
  {
    name: "华北风电场",
    children: [
      { type: "运行", value: 30 },
      { type: "检修", value: 20 },
    ],
  },
  {
    name: "华东光伏站",
    children: [
      { type: "运行", value: 12 },
      { type: "检修", value: 14 },
    ],
  },
  {
    name: "华南储能站",
    children: [
      { type: "运行", value: 18 },
      { type: "检修", value: 6 },
    ],
  },
];
