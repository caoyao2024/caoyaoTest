// src/mock/reportMeta.js — 机构/人员/报表目录/报告期等元数据
export const INSTITUTION = {
  name: "华川市商业银行股份有限公司",
  shortName: "华川银行",
  department: "计划财务部",
  platform: "监管报送平台",
  regulator: "华川银保监分局",
};

export const STAFF = {
  compilers: [
    { name: "陈志远", duty: "报表岗" },
    { name: "刘敏", duty: "报表岗" },
    { name: "赵慧", duty: "报表岗" },
  ],
  reviewers: [
    { name: "王建国", duty: "复核岗" },
    { name: "李晓芳", duty: "复核岗" },
  ],
  approver: { name: "周明华", duty: "分管行长" },
};

// 报表切换下拉的报表目录(CAPLIQ 为本期专项,其余未生成 → 空态)
export const REPORTS = [
  { key: "CAPLIQ", name: "资本与流动性专项报表", code: "JG-CAPLIQ-03", tag: "G04/G21/G02/G03 合订" },
  { key: "G01", name: "G01 资产负债表", code: "G01", tag: "未生成" },
  { key: "G04", name: "G04 资本充足率汇总表", code: "G04", tag: "未生成" },
  { key: "G24", name: "G24 流动性期限缺口统计表", code: "G24", tag: "未生成" },
  { key: "S71", name: "S71 房地产贷款风险监测表", code: "S71", tag: "未生成" },
];

// 可用报告期(其余报告期 → 空态)
export const PERIODS = {
  "2026Q3": { label: "2026年第三季度", end: "2026-09-30", generatedAt: "2026-10-12 09:36" },
  "2026Q2": { label: "2026年第二季度", end: "2026-06-30", generatedAt: "2026-07-10 10:14" },
};

export function periodLabel(code) {
  return (PERIODS[code] && PERIODS[code].label) || code;
}

export function reportMetaOf(key) {
  return REPORTS.find((r) => r.key === key);
}

// 代码 → 季度代表日期(用于 DatePicker 受控值)
export function periodToDate(code) {
  const m = /^(\d{4})Q([1-4])$/.exec(code);
  if (!m) return null;
  const month = Number(m[2]) * 3; // 季度末月份(1-12)
  return `${m[1]}-${String(month).padStart(2, "0")}-01`;
}

export const CURRENCY_UNIT = "人民币 / 百万元（比率除外）";
export const REPORT_VERSION = "V2.4";
export const PRINT_NOTE = "A4 横向打印，共 5 页（含签批页），双面打印后加盖骑缝章归档";
