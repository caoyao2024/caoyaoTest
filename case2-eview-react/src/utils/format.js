// src/utils/format.js — 数字格式化工具(千分位/百分比/带符号)
export function formatAmount(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "--";
  const num = Number(value);
  const sign = num < 0 ? "-" : "";
  const fixed = Math.abs(num).toFixed(2);
  const parts = fixed.split(".");
  const grouped = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}${grouped}.${parts[1]}`;
}

export function formatPercent(value, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "--";
  return `${Number(value).toFixed(digits)}%`;
}

export function formatSigned(value, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "--";
  const num = Number(value);
  const sign = num < 0 ? "-" : num > 0 ? "+" : "";
  const fixed = Math.abs(num).toFixed(digits);
  const parts = fixed.split(".");
  const grouped = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}${grouped}.${parts[1]}`;
}

// 增减额(百万元,带符号)
export function formatDeltaAmount(value) {
  return formatSigned(value);
}

// 增减幅(百分比,带符号)
export function formatDeltaPercent(value) {
  return `${formatSigned(value)}%`;
}

// 百分点(带符号)
export function formatPctPoint(value) {
  return `${formatSigned(value)}pct`;
}
