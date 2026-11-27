// src/mock/liquidity.js — 流动性专项数据(12 个月折线/期限缺口/监管指标表/雷达达标度)

// 近 15 个月月度监测(%,3 个系列;各报告期视图取「截至当期」的近 12 个月)
// 约束:2026-06 = Q2 季末快照,2026-09 = Q3 季末快照(与指标表一致)
const MONTHLY = [
  { month: "2025-07", liquidityRatio: 38.4, hqlaRatio: 105.2, matchRatio: 106.8 },
  { month: "2025-08", liquidityRatio: 39.1, hqlaRatio: 106.8, matchRatio: 108.2 },
  { month: "2025-09", liquidityRatio: 40.2, hqlaRatio: 107.4, matchRatio: 109.5 },
  { month: "2025-10", liquidityRatio: 39.6, hqlaRatio: 108.2, matchRatio: 110.4 },
  { month: "2025-11", liquidityRatio: 40.8, hqlaRatio: 109.6, matchRatio: 112.8 },
  { month: "2025-12", liquidityRatio: 41.2, hqlaRatio: 111.0, matchRatio: 114.6 },
  { month: "2026-01", liquidityRatio: 40.3, hqlaRatio: 109.4, matchRatio: 113.2 },
  { month: "2026-02", liquidityRatio: 41.5, hqlaRatio: 110.8, matchRatio: 115.8 },
  { month: "2026-03", liquidityRatio: 42.1, hqlaRatio: 112.6, matchRatio: 117.6 },
  { month: "2026-04", liquidityRatio: 43.3, hqlaRatio: 113.4, matchRatio: 118.4 },
  { month: "2026-05", liquidityRatio: 44.2, hqlaRatio: 114.9, matchRatio: 119.2 },
  { month: "2026-06", liquidityRatio: 39.6, hqlaRatio: 115.6, matchRatio: 119.6 },
  { month: "2026-07", liquidityRatio: 40.4, hqlaRatio: 116.2, matchRatio: 121.4 },
  { month: "2026-08", liquidityRatio: 42.6, hqlaRatio: 117.5, matchRatio: 124.2 },
  { month: "2026-09", liquidityRatio: 41.8, hqlaRatio: 118.4, matchRatio: 126.5 },
];

const MONTH_BY_PERIOD_END = { "2026Q3": "2026-09", "2026Q2": "2026-06" };

// 各期限缺口(百万元,7 个期限段)
const GAP_BARS = {
  "2026Q3": [
    { band: "次日", gap: 1820 },
    { band: "2-7 天", gap: 960 },
    { band: "8-30 天", gap: -1240 },
    { band: "31-90 天", gap: 2310 },
    { band: "91-180 天", gap: -860 },
    { band: "181-360 天", gap: 1520 },
    { band: "1 年以上", gap: 4860 },
  ],
  "2026Q2": [
    { band: "次日", gap: 1640 },
    { band: "2-7 天", gap: 880 },
    { band: "8-30 天", gap: -1080 },
    { band: "31-90 天", gap: 2050 },
    { band: "91-180 天", gap: -720 },
    { band: "181-360 天", gap: 1390 },
    { band: "1 年以上", gap: 4420 },
  ],
};

// 流动性监管指标表 10 行(revalidated=true 时 V10 缺口率复算回落)
const INDICATORS = {
  "2026Q3": [
    { id: "liq-ratio", name: "流动性比例", requirement: "≥ 25%", current: 41.8, prev: 39.6, status: "pass", note: "高于底线 16.80pct" },
    { id: "hqla", name: "优质流动性资产充足率", requirement: "≥ 100%", current: 118.4, prev: 115.6, status: "pass", note: "较上季提升 2.80pct" },
    { id: "match", name: "流动性匹配率", requirement: "≥ 100%", current: 126.5, prev: 119.6, status: "pass", note: "资金运用期限结构改善" },
    { id: "gap", name: "流动性缺口率（90 天）", requirement: "≤ 10%", current: 11.2, prev: 9.6, status: "fail", note: "超阈值 1.20pct，已提交说明" },
    { id: "core-liab", name: "核心负债依存度", requirement: "≥ 60%", current: 64.3, prev: 63.2, status: "pass", note: "核心存款占比稳定" },
    { id: "ib-liab", name: "同业负债占总负债比例", requirement: "≤ 25%", current: 23.8, prev: 24.1, status: "pass", note: "距限额 1.20pct" },
    { id: "top10", name: "最大十家客户存款占比", requirement: "≤ 30%", current: 29.1, prev: 27.2, status: "warning", note: "接近阈值，持续监测" },
    { id: "ldr", name: "存贷比（监测）", requirement: "≤ 90%", current: 89.6, prev: 88.9, status: "pass", note: "监测类指标" },
    { id: "reserve", name: "备付金水平（监测）", requirement: "监测", current: 2.14, prev: 2.08, status: "pass", note: "监测类指标，无限值" },
    { id: "excess-reserve", name: "人民币超额准备金率", requirement: "监测", current: 1.86, prev: 1.76, status: "pass", note: "监测类指标，无限值" },
  ],
  "2026Q2": [
    { id: "liq-ratio", name: "流动性比例", requirement: "≥ 25%", current: 39.6, prev: 38.1, status: "pass", note: "高于底线 14.60pct" },
    { id: "hqla", name: "优质流动性资产充足率", requirement: "≥ 100%", current: 115.6, prev: 113.2, status: "pass", note: "较上季提升 2.40pct" },
    { id: "match", name: "流动性匹配率", requirement: "≥ 100%", current: 119.6, prev: 117.4, status: "pass", note: "持续高于底线" },
    { id: "gap", name: "流动性缺口率（90 天）", requirement: "≤ 10%", current: 9.6, prev: 8.9, status: "pass", note: "处于阈值内" },
    { id: "core-liab", name: "核心负债依存度", requirement: "≥ 60%", current: 63.2, prev: 62.4, status: "pass", note: "核心存款占比稳定" },
    { id: "ib-liab", name: "同业负债占总负债比例", requirement: "≤ 25%", current: 24.1, prev: 23.6, status: "pass", note: "距限额 0.90pct" },
    { id: "top10", name: "最大十家客户存款占比", requirement: "≤ 30%", current: 27.2, prev: 26.5, status: "pass", note: "处于安全区间" },
    { id: "ldr", name: "存贷比（监测）", requirement: "≤ 90%", current: 88.9, prev: 88.2, status: "pass", note: "监测类指标" },
    { id: "reserve", name: "备付金水平（监测）", requirement: "监测", current: 2.08, prev: 2.02, status: "pass", note: "监测类指标，无限值" },
    { id: "excess-reserve", name: "人民币超额准备金率", requirement: "监测", current: 1.76, prev: 1.7, status: "pass", note: "监测类指标，无限值" },
  ],
};

// 雷达 5 维达标度:本期值对监管底线(反向指标取底线/实际值)
function buildRadar(indicators) {
  const find = (id) => indicators.find((row) => row.id === id);
  const liq = find("liq-ratio");
  const hqla = find("hqla");
  const match = find("match");
  const core = find("core-liab");
  const ib = find("ib-liab");
  return {
    dims: ["流动性比例", "优质充足率", "流动性匹配率", "核心负债依存度", "同业负债空间"],
    current: [
      (liq.current / 25) * 100,
      hqla.current,
      match.current,
      (core.current / 60) * 100,
      (25 / ib.current) * 100,
    ].map((v) => Math.round(v * 10) / 10),
  };
}

export function buildLiquidity(periodCode, revalidated) {
  const indicators = INDICATORS[periodCode];
  const gaps = GAP_BARS[periodCode];
  const endMonth = MONTH_BY_PERIOD_END[periodCode];
  if (!indicators || !gaps || !endMonth) return null;

  const endIndex = MONTHLY.findIndex((m) => m.month === endMonth);
  const monthly = MONTHLY.slice(Math.max(0, endIndex - 11), endIndex + 1);

  // 重新校验后,90 天缺口率按调整后口径复算回落至阈值内(V10)
  const rows = revalidated
    ? indicators.map((row) =>
        row.id === "gap" ? { ...row, current: 9.6, status: "pass", note: "重新校验口径后回落至阈值内" } : row
      )
    : indicators;

  return {
    monthly,
    gapBars: gaps,
    indicators: rows,
    radar: buildRadar(rows),
  };
}
