// Layer 2: mock — 盾构掘进参数与线路区间数据

import { buildRings50 } from "../utils/stream.js";
import { IconPlusIcCarLayers, IconPlusIcCarRotateRight, IconPlusIcIndustryRuler, IconPlusIcIctNavigateToPanel, IconPlusIcPublicDashboard, IconPlusIcPublicFlash } from '@hui/icon-plus';

// 当前环号
export const CURRENT_RING = 1289;

// 当前环 6 项掘进参数（各带偏离度 = 当前值 / 控制上限）
export const SHIELD_PARAMS = [
  { key: "thrust", name: "总推力", icon: <IconPlusIcPublicFlash iconSize="0.875rem" iconColor={['currentcolor']} />, value: 31240, unit: "kN", limit: 36000, deviation: 86.8 },
  { key: "torque", name: "刀盘扭矩", icon: <IconPlusIcPublicDashboard iconSize="0.875rem" iconColor={['currentcolor']} />, value: 5180, unit: "kN·m", limit: 6500, deviation: 79.7 },
  { key: "rpm", name: "刀盘转速", icon: <IconPlusIcCarRotateRight iconSize="0.875rem" iconColor={['currentcolor']} />, value: 1.6, unit: "rpm", limit: 3.0, deviation: 53.3 },
  { key: "earthPressure", name: "土仓压力", icon: <IconPlusIcIctNavigateToPanel iconSize="0.875rem" iconColor={['currentcolor']} />, value: 2.47, unit: "bar", limit: 3.0, deviation: 82.3 },
  { key: "penetration", name: "贯入度", icon: <IconPlusIcIndustryRuler iconSize="0.875rem" iconColor={['currentcolor']} />, value: 42, unit: "mm/环", limit: 65, deviation: 64.6 },
  { key: "grouting", name: "注浆量", icon: <IconPlusIcCarLayers iconSize="0.875rem" iconColor={['currentcolor']} />, value: 6.1, unit: "m³/环", limit: 8.5, deviation: 71.8 },
];

// 近 50 环推力与扭矩（柱线组合图数据；每 5 环取样为 10 根柱，保证 x 轴环号标签完整显示不重叠）
export const RINGS_SERIES = buildRings50(CURRENT_RING - 49, 50).filter(
  (item) => (CURRENT_RING - Number(item["环号"])) % 5 === 0
);

// 地表沉降控制达标率（环形进度图）
export const COMPLIANCE = { value: 87.4, total: 124, pass: 108 };

// 指标条静态口径
export const METRIC_META = {
  avgConfirmMinutes: 6.8,
  yesterdayDelta: 12,
  torque: { value: 5180, limit: 6500, deviation: 79.7 },
  settlement: { limit: 30, pointId: "DB-04-12" },
};
