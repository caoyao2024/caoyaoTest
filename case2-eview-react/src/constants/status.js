// src/constants/status.js — 状态/枚举语义映射(校验结果走语义色:失败=error 警告=warning 通过=success)
export const CHECK_RESULT = {
  pass: { label: "通过", color: "success" },
  warning: { label: "警告", color: "warning" },
  fail: { label: "失败", color: "error" },
};

export const RULE_LEVEL = {
  normal: { label: "一般", color: "default" },
  important: { label: "重要", color: "processing" },
  critical: { label: "关键", color: "error" },
};

export const REPORT_STATUS = {
  pendingReview: { label: "待复核", color: "processing" },
  submitted: { label: "已报送", color: "success" },
};

// 编制/复核/签批三级签章状态(随审批进度变化)
export const SIGN_STATUS = {
  done: { label: "已完成", color: "success" },
  doing: { label: "复核中", color: "processing" },
  todo: { label: "待签批", color: "default" },
};

// 报表页目录(共 5 页,一次只显示一页)
export const PAGE_CATALOG = [
  { page: 1, title: "封面与汇总", hint: "机构概览 · 核心指标 · 报送进度" },
  { page: 2, title: "资产负债表", hint: "本期/上期对比 · 勾稽核对" },
  { page: 3, title: "资本充足率", hint: "三级资本 · 监管红线对标" },
  { page: 4, title: "流动性", hint: "期限缺口 · 监管指标达标度" },
  { page: 5, title: "附注与说明", hint: "口径/变动/期后事项 · 复核确认" },
];

export const REPORT_PAGE_COUNT = 5;
