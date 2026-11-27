// src/mock/validation.js — 校验清单 16 条规则(结果覆盖 通过/警告/失败)
// revalidated=true 时,V02/V10 按补录调整后结果刷新。
const RULES = [
  {
    ruleId: "V01", category: "勾稽核对", item: "资产总计 = 负债合计 + 所有者权益合计",
    result: "pass", diff: "0.00", level: "critical", handler: "系统", locatePage: 2, locateRow: "assets-total",
    explanation: "资产总计与负债加权益勾稽差异为零，关系平衡。",
  },
  {
    ruleId: "V02", category: "勾稽核对", item: "贷款净额与信贷系统逐日勾稽",
    result: "fail", diff: "+2.50", level: "critical", handler: "陈志远", locatePage: 2, locateRow: "loans-net",
    explanation: "报表贷款净额较信贷系统多计 2.50 百万元，源于 9 月末银团贷款划款在途，需补录调整或出具余额调节表。",
    resolved: { result: "pass", diff: "0.00", note: "补录调整后已与信贷系统勾稽一致" },
  },
  {
    ruleId: "V03", category: "勾稽核对", item: "存款分项与核心系统余额勾稽",
    result: "pass", diff: "0.00", level: "important", handler: "刘敏", locatePage: 2, locateRow: "retail-deposit",
    explanation: "单位存款、个人存款季末余额与核心系统一致，无差异。",
  },
  {
    ruleId: "V04", category: "勾稽核对", item: "资本净额与 G04 资本报表交叉核对",
    result: "pass", diff: "0.00", level: "critical", handler: "赵慧", locatePage: 3, locateRow: null,
    explanation: "资本净额与 G04 资本明细表加总结果一致。",
  },
  {
    ruleId: "V05", category: "资本充足", item: "核心一级资本充足率高于监管红线",
    result: "pass", diff: "+3.30", level: "important", handler: "系统", locatePage: 3, locateRow: null,
    explanation: "核心一级资本充足率高于 7.50% 红线 3.30 个百分点。",
  },
  {
    ruleId: "V06", category: "资本充足", item: "核心一级资本充足率达内部目标",
    result: "warning", diff: "-0.20", level: "normal", handler: "王建国", locatePage: 3, locateRow: null,
    explanation: "实际值低于内部目标 11.00% 共 0.20 个百分点，建议四季度关注利润留存节奏。",
  },
  {
    ruleId: "V07", category: "资本充足", item: "二级资本计入上限复算",
    result: "pass", diff: "0.00", level: "important", handler: "系统", locatePage: 3, locateRow: null,
    explanation: "二级资本计入额未超过信用风险加权资产上限，复算一致。",
  },
  {
    ruleId: "V08", category: "流动性", item: "流动性比例 ≥ 25%",
    result: "pass", diff: "+16.80", level: "critical", handler: "系统", locatePage: 4, locateRow: null,
    explanation: "本期流动性比例高于监管底线 16.80 个百分点。",
  },
  {
    ruleId: "V09", category: "流动性", item: "优质流动性资产充足率 ≥ 100%",
    result: "pass", diff: "+18.40", level: "important", handler: "系统", locatePage: 4, locateRow: null,
    explanation: "充足率 118.40%，达标且较上季提升 2.80 个百分点。",
  },
  {
    ruleId: "V10", category: "流动性", item: "流动性缺口率（90 天）≤ 10%",
    result: "fail", diff: "+1.20", level: "critical", handler: "王建国", locatePage: 4, locateRow: "gap",
    explanation: "90 天缺口率超阈值 1.20 个百分点，主要因 10 月同业存单集中到期，需调整期限结构。",
    resolved: { result: "pass", diff: "-0.40", note: "重新校验口径后缺口率回落至 9.60%" },
  },
  {
    ruleId: "V11", category: "流动性", item: "同业负债占总负债 ≤ 25%",
    result: "pass", diff: "+1.20", level: "normal", handler: "系统", locatePage: 4, locateRow: null,
    explanation: "同业负债占比 23.80%，距限额尚有 1.20 个百分点空间。",
  },
  {
    ruleId: "V12", category: "数据一致性", item: "外币项折算汇率取值一致性",
    result: "pass", diff: "0.00", level: "normal", handler: "陈志远", locatePage: null, locateRow: null,
    explanation: "外币资产负债折算均采用季末人民币汇率中间价，口径一致。",
  },
  {
    ruleId: "V13", category: "数据一致性", item: "债券投资估值与计财台账差异",
    result: "warning", diff: "-1.80", level: "important", handler: "刘敏", locatePage: 2, locateRow: "bond-invest",
    explanation: "公允价值估值与台账存在 1.80 百万元尾差，源于估值基准时点差异，建议随报表出具说明。",
  },
  {
    ruleId: "V14", category: "数据一致性", item: "减值准备计提口径一致性",
    result: "pass", diff: "0.00", level: "important", handler: "赵慧", locatePage: 2, locateRow: "loans-net",
    explanation: "贷款减值准备与新金融工具准则预期信用损失模型计提结果一致。",
  },
  {
    ruleId: "V15", category: "阈值监控", item: "不良贷款率单季变动 ≤ 0.50pct",
    result: "pass", diff: "-0.06", level: "normal", handler: "系统", locatePage: 1, locateRow: null,
    explanation: "不良贷款率较上季下降 0.06 个百分点，处于安全区间。",
  },
  {
    ruleId: "V16", category: "阈值监控", item: "最大十家客户存款占比 ≤ 30%",
    result: "warning", diff: "-0.90", level: "normal", handler: "王建国", locatePage: 4, locateRow: null,
    explanation: "占比 29.10%，距阈值 0.90 个百分点，需持续监测存款集中度。",
  },
];

export function buildValidationRules(revalidated) {
  return RULES.map((rule) => {
    if (revalidated && rule.resolved) {
      return {
        ...rule,
        result: rule.resolved.result,
        diff: rule.resolved.diff,
        explanation: `${rule.explanation}（${rule.resolved.note}）`,
      };
    }
    return { ...rule };
  });
}

// 分类目录(抽屉左侧 Menu)
export const RULE_CATEGORIES = ["全部规则", "勾稽核对", "资本充足", "流动性", "数据一致性", "阈值监控"];
