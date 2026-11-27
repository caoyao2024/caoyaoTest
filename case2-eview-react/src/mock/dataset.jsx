// src/mock/dataset.js — 报告期数据集装配器
// 报表/报告期无数据时返回 null(视图层显示空态);重新校验(revalidated)后差异行状态刷新。
import { PERIODS, periodLabel, reportMetaOf, INSTITUTION, CURRENCY_UNIT, REPORT_VERSION } from "./reportMeta.js";
import { buildBalanceSheet } from "./balanceSheet.js";
import { buildCapital } from "./capital.js";
import { buildLiquidity } from "./liquidity.js";
import { buildValidationRules } from "./validation.js";
import { NOTE_GROUPS, TIMELINE, NPL_RATIO, INITIAL_REVIEW_COMMENT } from "./notes.js";
import { buildSupplement } from "./supplements.js";
import { prevPeriodOf } from "./balanceSheet.js";
import { IconPlusIcPublicBuilding, IconPlusIcPublicDashboard, IconPlusIcIctClosedLoopShielded, IconPlusIcPublicMoneyCircle, IconPlusIcPublicSortDown, IconPlusIcPublicSortUp, IconPlusIcPublicTransverseRectangleTemplate } from '@hui/icon-plus';

// 资产结构饼图 5 桶(由资产负债表行汇总)
function buildAssetPie(balance) {
  const byId = {};
  balance.rows.forEach((row) => { byId[row.id] = row.current; });
  return [
    { name: "贷款及垫款净额", value: byId["loans-net"] },
    { name: "债券及其他投资", value: byId["bond-invest"] + byId["other-invest"] },
    { name: "现金及存放央行", value: byId["cash-cb"] },
    { name: "同业及买入返售", value: byId["ib-asset"] + byId["repo-asset"] },
    { name: "应收及其他资产", value: byId["receivable"] + byId["fixed-asset"] + byId["other-asset"] },
  ];
}

// 封面 6 张概要指标卡
function buildCoverMetrics(periodCode, balance, capital) {
  const prevCode = prevPeriodOf(periodCode);
  const pctDelta = (current, prev) => (prev == null || prev === 0 ? null : ((current - prev) / prev) * 100);
  const history = capital.history;
  const carRow = history[history.length - 1];
  const carPrev = history.length > 1 ? history[history.length - 2] : null;
  const prevNpl = prevCode ? NPL_RATIO[prevCode] : null;

  return [
    {
      id: "total-assets", label: "总资产", value: balance.totals.assets, unit: "百万元", icon: <IconPlusIcPublicBuilding iconSize="1rem" iconColor={['currentcolor']} className="metric-card-icon" />,
      trend: pctDelta(balance.totals.assets, balance.totals.prevAssets), trendUnit: "%", trendIcon: <IconPlusIcPublicSortUp iconSize="0.75rem" iconColor={['currentcolor']} />, semantic: "positive",
      sub: "较上期变动",
    },
    {
      id: "loan-balance", label: "贷款余额", value: balance.loanBalance, unit: "百万元", icon: <IconPlusIcPublicMoneyCircle iconSize="1rem" iconColor={['currentcolor']} className="metric-card-icon" />,
      trend: pctDelta(balance.loanBalance, balance.prevLoanBalance), trendUnit: "%", trendIcon: <IconPlusIcPublicSortUp iconSize="0.75rem" iconColor={['currentcolor']} />, semantic: "positive",
      sub: "含贷款减值准备",
    },
    {
      id: "deposit-balance", label: "存款余额", value: balance.depositBalance, unit: "百万元", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1rem" iconColor={['currentcolor']} className="metric-card-icon" />,
      trend: pctDelta(balance.depositBalance, balance.prevDepositBalance), trendUnit: "%", trendIcon: <IconPlusIcPublicSortUp iconSize="0.75rem" iconColor={['currentcolor']} />, semantic: "positive",
      sub: "单位存款 + 个人存款",
    },
    {
      id: "capital-net", label: "资本净额", value: capital.capitalNet, unit: "百万元", icon: <IconPlusIcIctClosedLoopShielded iconSize="1rem" iconColor={['currentcolor']} className="metric-card-icon" />,
      trend: pctDelta(capital.capitalNet, capital.prevCapitalNet), trendUnit: "%", trendIcon: <IconPlusIcPublicSortUp iconSize="0.75rem" iconColor={['currentcolor']} />, semantic: "positive",
      sub: "三级资本合计净额",
    },
    {
      id: "capital-adequacy-ratio", label: "资本充足率", value: carRow.total, unit: "%", icon: <IconPlusIcPublicDashboard iconSize="1rem" iconColor={['currentcolor']} className="metric-card-icon" />,
      trend: carPrev ? carRow.total - carPrev.total : null, trendUnit: "pct", trendIcon: <IconPlusIcPublicSortUp iconSize="0.75rem" iconColor={['currentcolor']} />, semantic: "positive",
      sub: "监管红线 10.50%",
    },
    {
      id: "npl-ratio", label: "不良贷款率", value: NPL_RATIO[periodCode], unit: "%", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1rem" iconColor={['currentcolor']} className="metric-card-icon" />,
      trend: prevNpl == null ? null : NPL_RATIO[periodCode] - prevNpl, trendUnit: "pct", trendIcon: <IconPlusIcPublicSortDown iconSize="0.75rem" iconColor={['currentcolor']} />, semantic: "positive",
      sub: "较上期下降为改善",
    },
  ];
}

export function buildDataset(periodCode, reportKey, revalidated) {
  const report = reportMetaOf(reportKey);
  const period = PERIODS[periodCode];
  // 仅「资本与流动性专项报表」在 2026Q2/2026Q3 已生成,其余组合 → 空态
  if (!report || !period || report.key !== "CAPLIQ") return null;

  const balance = buildBalanceSheet(periodCode, revalidated);
  const capital = buildCapital(periodCode);
  const liquidity = buildLiquidity(periodCode, revalidated);
  const supplement = buildSupplement(periodCode);
  if (!balance || !capital || !liquidity || !supplement) return null;

  return {
    periodCode,
    reportKey,
    revalidated,
    meta: {
      institutionName: INSTITUTION.name,
      department: INSTITUTION.department,
      reportName: report.name,
      reportCode: report.code,
      periodLabel: period.label,
      currencyUnit: CURRENCY_UNIT,
      generatedAt: period.generatedAt,
      version: REPORT_VERSION,
    },
    cover: {
      metrics: buildCoverMetrics(periodCode, balance, capital),
      assetPie: buildAssetPie(balance),
      timeline: TIMELINE[periodCode] || [],
      initialReviewComment: INITIAL_REVIEW_COMMENT,
    },
    balance,
    capital,
    liquidity,
    supplement,
    notes: NOTE_GROUPS,
    validation: { rules: buildValidationRules(revalidated) },
  };
}
