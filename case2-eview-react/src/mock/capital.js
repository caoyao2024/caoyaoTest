// src/mock/capital.js — 资本充足率专项数据(子弹图/RWA 构成/资本明细/近 9 个季度历史)
// 三级资本充足率均高于监管红线(核心一级 7.50 / 一级 8.50 / 总资本 10.50)

// 近 9 个季度资本充足率(%,折线图按报告期取「截至当期」的近 8 个季度)
const CAPITAL_HISTORY = [
  { quarter: "2024Q3", coreTier1: 9.74, tier1: 11.02, total: 13.18 },
  { quarter: "2024Q4", coreTier1: 9.82, tier1: 11.15, total: 13.31 },
  { quarter: "2025Q1", coreTier1: 9.95, tier1: 11.28, total: 13.48 },
  { quarter: "2025Q2", coreTier1: 10.08, tier1: 11.41, total: 13.66 },
  { quarter: "2025Q3", coreTier1: 9.96, tier1: 11.3, total: 13.52 },
  { quarter: "2025Q4", coreTier1: 10.21, tier1: 11.58, total: 13.89 },
  { quarter: "2026Q1", coreTier1: 10.42, tier1: 11.79, total: 14.18 },
  { quarter: "2026Q2", coreTier1: 10.58, tier1: 11.96, total: 14.35 },
  { quarter: "2026Q3", coreTier1: 10.8, tier1: 12.21, total: 14.6 },
];

// 子弹图 3 项指标:实际值 vs 监管红线 vs 内部目标
const BULLETS = {
  "2026Q3": [
    { name: "核心一级资本充足率", actual: 10.8, redLine: 7.5, target: 11.0 },
    { name: "一级资本充足率", actual: 12.21, redLine: 8.5, target: 12.0 },
    { name: "资本充足率", actual: 14.6, redLine: 10.5, target: 15.0 },
  ],
  "2026Q2": [
    { name: "核心一级资本充足率", actual: 10.58, redLine: 7.5, target: 11.0 },
    { name: "一级资本充足率", actual: 11.96, redLine: 8.5, target: 12.0 },
    { name: "资本充足率", actual: 14.35, redLine: 10.5, target: 15.0 },
  ],
};

// 风险加权资产(RWA)总额与构成(百万元)
const RWA = {
  "2026Q3": {
    total: 76400,
    composition: [
      { name: "信用风险加权资产", value: 59800 },
      { name: "操作风险加权资产", value: 13160 },
      { name: "市场风险加权资产", value: 3440 },
    ],
  },
  "2026Q2": {
    total: 71816,
    composition: [
      { name: "信用风险加权资产", value: 56290 },
      { name: "操作风险加权资产", value: 12296 },
      { name: "市场风险加权资产", value: 3230 },
    ],
  },
};

// 资本明细 10 行(百万元;净额行带监管红线与达标状态)
const CAPITAL_DETAIL = {
  "2026Q3": [
    { item: "实收资本", amount: 5800, redLine: null, status: "none", note: "普通股股本,无优先股" },
    { item: "资本公积与其他综合收益", amount: 1020, redLine: null, status: "none", note: "含其他综合收益 -1,270 转出调整" },
    { item: "盈余公积及一般风险准备", amount: 2310, redLine: null, status: "none", note: "一般风险准备余额 1,180" },
    { item: "未分配利润", amount: 1830, redLine: null, status: "none", note: "含当季利润留存" },
    { item: "减：商誉及无形资产等扣减项", amount: -2708, redLine: null, status: "none", note: "商誉 620、其他无形资产 1,450、递延税资产净扣 638" },
    { item: "核心一级资本净额", amount: 8252, redLine: 7.5, status: "warning", note: "低于内部目标 11.00%，需关注留存节奏" },
    { item: "加：其他一级资本工具", amount: 1082, redLine: null, status: "none", note: "无固定期限资本债券(无期限)" },
    { item: "一级资本净额", amount: 9334, redLine: 8.5, status: "pass", note: "高于红线 3.71pct" },
    { item: "加：二级资本工具", amount: 1822, redLine: null, status: "none", note: "超额贷款损失准备 1,020 及二级资本债 802" },
    { item: "资本净额", amount: 11156, redLine: 10.5, status: "pass", note: "高于红线 4.10pct" },
  ],
  "2026Q2": [
    { item: "实收资本", amount: 5800, redLine: null, status: "none", note: "普通股股本,无优先股" },
    { item: "资本公积与其他综合收益", amount: 1020, redLine: null, status: "none", note: "含其他综合收益 -1,340" },
    { item: "盈余公积及一般风险准备", amount: 2130, redLine: null, status: "none", note: "一般风险准备余额 1,090" },
    { item: "未分配利润", amount: 1630, redLine: null, status: "none", note: "含当季利润留存" },
    { item: "减：商誉及无形资产等扣减项", amount: -2982, redLine: null, status: "none", note: "商誉 620、其他无形资产 1,480、递延税资产净扣 882" },
    { item: "核心一级资本净额", amount: 7598, redLine: 7.5, status: "warning", note: "低于内部目标 11.00%，需关注留存节奏" },
    { item: "加：其他一级资本工具", amount: 987, redLine: null, status: "none", note: "无固定期限资本债券(无期限)" },
    { item: "一级资本净额", amount: 8585, redLine: 8.5, status: "pass", note: "高于红线 3.46pct" },
    { item: "加：二级资本工具", amount: 1721, redLine: null, status: "none", note: "超额贷款损失准备 940 及二级资本债 781" },
    { item: "资本净额", amount: 10306, redLine: 10.5, status: "pass", note: "高于红线 3.85pct" },
  ],
};

// 各期资本净额(封面指标卡用;Q1 为 2026Q2 视图的上期值)
const CAPITAL_NET = { "2026Q3": 11156, "2026Q2": 10306, "2026Q1": 10050 };

export function buildCapital(periodCode) {
  const bullets = BULLETS[periodCode];
  const rwa = RWA[periodCode];
  const detail = CAPITAL_DETAIL[periodCode];
  if (!bullets || !rwa || !detail) return null;

  const rows = detail.map((row) => ({
    ...row,
    ratioOfRwa: (row.amount / rwa.total) * 100,
  }));

  return {
    bullets,
    rwa,
    detail: rows,
    capitalNet: CAPITAL_NET[periodCode],
    prevCapitalNet: CAPITAL_NET[prevQuarter(periodCode)] || null,
    // 折线图:截至本期近 8 个季度,3 个系列
    history: CAPITAL_HISTORY.slice(Math.max(0, CAPITAL_HISTORY.findIndex((h) => h.quarter === periodCode) - 7), CAPITAL_HISTORY.findIndex((h) => h.quarter === periodCode) + 1),
  };
}

function prevQuarter(code) {
  const m = /^(\d{4})Q([1-4])$/.exec(code);
  if (!m) return null;
  const y = Number(m[1]);
  const q = Number(m[2]);
  return q === 1 ? `${y - 1}Q4` : `${y}Q${q - 1}`;
}
