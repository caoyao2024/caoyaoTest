// Layer: utils — 事件流纯函数工具

import dayjs from "dayjs";

export const TIME_FMT = "YYYY-MM-DD HH:mm:ss";

// 监测值 / 阈值 → 进度百分比（>100 时由 Progress 自行截断显示，格式文本保留真实值）
export function percentOf(monitorValue, thresholdValue) {
  if (!thresholdValue) return 0;
  return Math.round((monitorValue / thresholdValue) * 100);
}

// 超标倍数
export function exceedRatio(monitorValue, thresholdValue) {
  if (!thresholdValue) return "0.00";
  return (monitorValue / thresholdValue).toFixed(2);
}

export function formatClock(occurTime) {
  return String(occurTime).slice(11, 19);
}

export function formatDate(occurTime) {
  return String(occurTime).slice(0, 10);
}

function round1(v) {
  return Math.round(v * 10) / 10;
}

// 字符串哈希（确定性种子）
function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * 同测点近 24 小时趋势（折线图数据，中文键名）
 * - 监测值：围绕阈值波动、终点与事件卡数值一致
 * - 预警值 / 报警值：两条常量参考线
 */
export function buildTrend24h(event) {
  const endHour = dayjs(event.occurTime).startOf("hour");
  const alarm = event.thresholdValue;
  const warn = round1(alarm * 0.85);
  const seed = hashStr(event.pointId + event.eventId);
  const phase = (seed % 628) / 100;
  const data = [];
  for (let i = 23; i >= 0; i -= 1) {
    const p = (23 - i) / 23;
    const wave = Math.sin(p * Math.PI * 1.6 + phase) * 0.1 + (p - 0.55) * 0.26;
    const jitter = Math.sin(seed % 97 + i * 2.7) * 0.03;
    let value = alarm * (0.68 + wave + jitter);
    if (i === 0) value = event.monitorValue;
    if (i === 1) value = event.monitorValue * 0.965;
    value = Math.max(round1(value), round1(alarm * 0.4));
    data.push({
      时间: endHour.subtract(i, "hour").format("HH:00"),
      监测值: round1(value),
      预警值: warn,
      报警值: alarm,
    });
  }
  return data;
}

/**
 * 近 50 环总推力与刀盘扭矩（柱线组合图数据，确定性生成，波动合理）
 * 1258–1263 环为换刀停机复推段（推力回落），1284 环起进入软岩段（推力抬升）
 */
export function buildRings50(startRing, ringCount) {
  const data = [];
  for (let i = 0; i < ringCount; i += 1) {
    const ring = startRing + i;
    const t = i;
    let thrust = 30200 + 2100 * Math.sin(t / 7.2) + 850 * Math.sin(t / 2.3 + 1.2);
    if (ring >= 1258 && ring <= 1263) thrust -= 4300 * (1 - Math.abs(ring - 1260) / 3);
    if (ring >= 1284) thrust += 2400;
    thrust += 220 * Math.sin(t * 3.7);
    let torque = 4620 + 620 * Math.sin(t / 8.5 + 0.7) + 260 * Math.sin(t / 2.9);
    if (ring >= 1258 && ring <= 1263) torque -= 900 * (1 - Math.abs(ring - 1260) / 3);
    if (ring >= 1284) torque += 520;
    torque += 90 * Math.sin(t * 4.1 + 0.6);
    data.push({
      环号: String(ring),
      总推力: Math.round(Math.min(Math.max(thrust, 25500), 35200)),
      刀盘扭矩: Math.round(Math.min(Math.max(torque, 3600), 5850)),
    });
  }
  return data;
}
