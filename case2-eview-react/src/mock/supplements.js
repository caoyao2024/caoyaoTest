// src/mock/supplements.js — 补充模块数据(贷款五级分类/资产负债期限结构/资本工具计划/流动性压力测试)
// 贷款五级分类:次级 + 可疑 + 损失 = 不良贷款(Q3 870/61,250 = 1.42%,Q2 870/58,860 = 1.48%)
const LOAN_CLASSIFICATION = {
  "2026Q3": [
    { level: "正常", amount: 55880, prevShareDelta: 0.32, note: "质量稳定,关注类迁徙率 1.8%" },
    { level: "关注", amount: 4500, prevShareDelta: -0.33, note: "迁徙率 4.2%,环比改善" },
    { level: "次级", amount: 480, prevShareDelta: -0.05, note: "新增 2 户小微逾期 30 天以上" },
    { level: "可疑", amount: 250, prevShareDelta: -0.03, note: "1 户核销待批,已计提足额" },
    { level: "损失", amount: 140, prevShareDelta: 0.03, note: "已全额计提减值准备" },
  ],
  "2026Q2": [
    { level: "正常", amount: 53470, prevShareDelta: 0.2, note: "投放结构优化,正常类占比回升" },
    { level: "关注", amount: 4520, prevShareDelta: -0.23, note: "延期还本付息到期重检" },
    { level: "次级", amount: 490, prevShareDelta: -0.04, note: "存量次级稳步压降" },
    { level: "可疑", amount: 260, prevShareDelta: -0.03, note: "1 户抵押物处置中" },
    { level: "损失", amount: 120, prevShareDelta: 0.1, note: "已全额计提减值准备" },
  ],
};

// 资产负债期限结构(百万元,按剩余期限;资产/负债合计与资产负债表勾稽一致)
const TERM_STRUCTURE = {
  "2026Q3": [
    { band: "即时偿还", assets: 12470, liabilities: 39500, hint: "活期存款集中,依赖备付与央行工具" },
    { band: "3 个月内", assets: 18920, liabilities: 15400, hint: "同业存单到期集中,已安排滚动发行" },
    { band: "3-12 个月", assets: 24650, liabilities: 19800, hint: "贷款投放回收与存款到期匹配" },
    { band: "1-5 年", assets: 28300, liabilities: 9250, hint: "债券投资与中长期贷款为主" },
    { band: "5 年以上", assets: 13570, liabilities: 3000, hint: "利率债与按揭资产,稳定错配" },
  ],
  "2026Q2": [
    { band: "即时偿还", assets: 11860, liabilities: 37200, hint: "活期存款集中,依赖备付与央行工具" },
    { band: "3 个月内", assets: 17650, liabilities: 14900, hint: "存单到期节奏平稳" },
    { band: "3-12 个月", assets: 23400, liabilities: 19300, hint: "贷款投放回收与存款到期匹配" },
    { band: "1-5 年", assets: 27600, liabilities: 9850, hint: "债券投资与中长期贷款为主" },
    { band: "5 年以上", assets: 14320, liabilities: 3000, hint: "利率债与按揭资产,稳定错配" },
  ],
};

// 资本工具与补充计划(静态;金额与资本明细/附注勾稽:二级资本债 802、无固定期限 987、超额准备 1,020)
const CAPITAL_PLAN = [
  { tool: "二级资本债券（第一期）", issueDate: "2021-06", maturity: "2031-06", amount: 400, remaining: "4.6 年", tier: "二级资本", status: "active" },
  { tool: "二级资本债券（第二期）", issueDate: "2023-03", maturity: "2033-03", amount: 402, remaining: "6.4 年", tier: "二级资本", status: "active" },
  { tool: "无固定期限资本债券", issueDate: "2024-09", maturity: "无固定期限", amount: 987, remaining: "—", tier: "其他一级资本", status: "active" },
  { tool: "超额贷款损失准备", issueDate: "滚动计提", maturity: "—", amount: 1020, remaining: "—", tier: "二级资本", status: "active" },
  { tool: "二级资本债券（第三期）", issueDate: "期后获批", maturity: "2027-03", amount: 1200, remaining: "待发行", tier: "二级资本", status: "pending" },
  { tool: "内源资本积累（利润留存）", issueDate: "持续", maturity: "—", amount: 320, remaining: "季度新增", tier: "核心一级资本", status: "ongoing" },
];

export const CAPITAL_PLAN_STATUS = {
  active: { label: "在存续", color: "success" },
  pending: { label: "待发行", color: "processing" },
  ongoing: { label: "进行中", color: "default" },
};

// 流动性压力测试(情景指标与监管底线)
const STRESS_TEST = {
  "2026Q3": [
    { scenario: "轻度冲击", liquidityRatio: 36.4, hqlaRatio: 104.2, matchRatio: 112.8, status: "pass", assumption: "存款净流失 5%,同业负债收缩 10%" },
    { scenario: "中度冲击", liquidityRatio: 31.8, hqlaRatio: 98.6, matchRatio: 104.4, status: "warning", assumption: "存款净流失 10%,同业负债收缩 25%" },
    { scenario: "重度冲击", liquidityRatio: 27.2, hqlaRatio: 92.1, matchRatio: 96.8, status: "fail", assumption: "存款净流失 15%,同业负债收缩 50%,需启动应急融资预案" },
    { scenario: "监管底线", liquidityRatio: 25, hqlaRatio: 100, matchRatio: 100, status: "none", assumption: "监管要求" },
  ],
  "2026Q2": [
    { scenario: "轻度冲击", liquidityRatio: 34.2, hqlaRatio: 101.8, matchRatio: 108.2, status: "pass", assumption: "存款净流失 5%,同业负债收缩 10%" },
    { scenario: "中度冲击", liquidityRatio: 29.6, hqlaRatio: 95.2, matchRatio: 100.6, status: "warning", assumption: "存款净流失 10%,同业负债收缩 25%" },
    { scenario: "重度冲击", liquidityRatio: 25.1, hqlaRatio: 88.4, matchRatio: 93.2, status: "fail", assumption: "存款净流失 15%,同业负债收缩 50%,需启动应急融资预案" },
    { scenario: "监管底线", liquidityRatio: 25, hqlaRatio: 100, matchRatio: 100, status: "none", assumption: "监管要求" },
  ],
};

const NPL_LEVELS = ["次级", "可疑", "损失"];

export function buildSupplement(periodCode) {
  const loans = LOAN_CLASSIFICATION[periodCode];
  const terms = TERM_STRUCTURE[periodCode];
  const stress = STRESS_TEST[periodCode];
  if (!loans || !terms || !stress) return null;

  const loanTotal = loans.reduce((acc, row) => acc + row.amount, 0);
  const assetTotal = terms.reduce((acc, row) => acc + row.assets, 0);
  const liabilityTotal = terms.reduce((acc, row) => acc + row.liabilities, 0);
  const nplAmount = loans
    .filter((row) => NPL_LEVELS.indexOf(row.level) >= 0)
    .reduce((acc, row) => acc + row.amount, 0);

  return {
    loanClassification: {
      rows: loans.map((row) => ({ ...row, share: (row.amount / loanTotal) * 100 })),
      total: loanTotal,
      nplAmount,
      nplRatio: (nplAmount / loanTotal) * 100,
    },
    termStructure: {
      rows: terms.map((row) => {
        const gap = row.assets - row.liabilities;
        return { ...row, gap, gapRate: (gap / assetTotal) * 100 };
      }),
      assetTotal,
      liabilityTotal,
    },
    capitalPlan: CAPITAL_PLAN,
    stressTest: stress,
  };
}
