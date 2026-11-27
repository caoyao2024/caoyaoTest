// src/mock/balanceSheet.js — 资产负债表 22 行(资产 = 负债 + 所有者权益,单位:百万元)
// 支持 2026Q1/Q2/Q3 三期数值;总计行由分项加总计算,勾稽关系恒成立。
// 行可展开:口径说明(calibre) + 构成明细(composition,6 行,占比口径)。

const PERIOD_ORDER = ["2026Q1", "2026Q2", "2026Q3"];

export function prevPeriodOf(periodCode) {
  const i = PERIOD_ORDER.indexOf(periodCode);
  return i > 0 ? PERIOD_ORDER[i - 1] : null;
}

// 各期发生额(百万元)
const AMOUNTS = {
  "2026Q3": {
    "cash-cb": 8920, "ib-asset": 5560, "repo-asset": 1260, "loans-net": 58640,
    "bond-invest": 16850, "other-invest": 2950, "receivable": 1140, "fixed-asset": 2330,
    "other-asset": 260,
    "cb-borrow": 1500, "ib-liab": 8990, "repo-liab": 1850, "corp-deposit": 24800,
    "retail-deposit": 43600, "bond-payable": 3600, "payable-tax": 890, "other-liab": 1720,
    "paid-capital": 6820, "retained": 4140,
  },
  "2026Q2": {
    "cash-cb": 8410, "ib-asset": 6120, "repo-asset": 980, "loans-net": 56380,
    "bond-invest": 16720, "other-invest": 2610, "receivable": 1090, "fixed-asset": 2280,
    "other-asset": 240,
    "cb-borrow": 1200, "ib-liab": 9540, "repo-liab": 1620, "corp-deposit": 23900,
    "retail-deposit": 43050, "bond-payable": 3600, "payable-tax": 860, "other-liab": 480,
    "paid-capital": 6820, "retained": 3760,
  },
  "2026Q1": {
    "cash-cb": 8650, "ib-asset": 5480, "repo-asset": 1150, "loans-net": 54720,
    "bond-invest": 15660, "other-invest": 2430, "receivable": 1060, "fixed-asset": 2240,
    "other-asset": 230,
    "cb-borrow": 1100, "ib-liab": 9120, "repo-liab": 1380, "corp-deposit": 23250,
    "retail-deposit": 41900, "bond-payable": 3600, "payable-tax": 830, "other-liab": 100,
    "paid-capital": 6820, "retained": 3520,
  },
};

// 贷款减值准备(贷款余额 = 贷款净额 + 减值准备)
const LOAN_PROVISION = { "2026Q3": 2610, "2026Q2": 2480, "2026Q1": 2400 };

const ASSET_IDS = ["cash-cb", "ib-asset", "repo-asset", "loans-net", "bond-invest", "other-invest", "receivable", "fixed-asset", "other-asset"];
const LIAB_IDS = ["cb-borrow", "ib-liab", "repo-liab", "corp-deposit", "retail-deposit", "bond-payable", "payable-tax", "other-liab"];
const EQUITY_IDS = ["paid-capital", "retained"];

// 22 行定义:项目/口径说明/构成明细(名称+占比)/状态/备注
const ROW_DEFS = [
  {
    id: "cash-cb", item: "现金及存放中央银行款项", section: "asset", status: "pass", note: "--",
    calibre: "含库存现金与存放央行的法定、超额存款准备金及清算款项，按季内日终余额算术平均折算。",
    composition: [["库存现金", 0.05], ["法定存款准备金", 0.6], ["超额存款准备金", 0.19], ["存放央行清算款项", 0.1], ["存放央行定期存款", 0.05], ["外币折算差额", 0.01]],
  },
  {
    id: "ib-asset", item: "存放同业及拆出资金", section: "asset", status: "pass", note: "境外存放受外债额度控制",
    calibre: "含存放境内外同业存款与拆放同业款项；逾期 90 天以上部分已全额计提减值准备。",
    composition: [["存放境内银行", 0.5], ["存放境外银行", 0.1], ["拆放同业隔夜", 0.2], ["拆放同业 7 天以上", 0.15], ["买入票据", 0.04], ["其他同业往来", 0.01]],
  },
  {
    id: "repo-asset", item: "买入返售金融资产", section: "asset", status: "warning", note: "单季增幅 28.57%，超波动监测阈值 20%",
    calibre: "按质押式、买断式及票据回购分类统计，标的券按第三方估值中枢逐日盯市。",
    composition: [["债券质押式回购", 0.55], ["债券买断式回购", 0.24], ["票据回购", 0.12], ["同业存单回购", 0.05], ["利率债标的", 0.02], ["其他标的", 0.02]],
  },
  {
    id: "loans-net", item: "客户贷款及垫款净额", section: "asset", status: "fail", note: "与信贷系统差异 +2.50 百万元，待补录确认",
    calibre: "客户贷款及垫款总额扣除贷款减值准备后的净额，与信贷管理系统按日勾稽，差异需在数据补录模块说明。",
    composition: [["个人住房贷款", 0.32], ["个人经营性贷款", 0.15], ["信用卡透支", 0.02], ["公司流动资金贷款", 0.28], ["公司项目贷款", 0.16], ["票据贴现", 0.07]],
  },
  {
    id: "bond-invest", item: "债券投资", section: "asset", status: "pass", note: "政策性金融债占比过半",
    calibre: "按剩余期限与券种分类；交易性账户按公允价值计量，AC 类按摊余成本计量。",
    composition: [["政策性金融债", 0.4], ["国债", 0.25], ["同业存单", 0.2], ["企业债及中票", 0.1], ["公司债", 0.04], ["其他债券", 0.01]],
  },
  {
    id: "other-invest", item: "其他金融资产投资", section: "asset", status: "pass", note: "--",
    calibre: "含基金、券商资管及信托计划投资，底层资产穿透至最终债务人并纳入集中度监测。",
    composition: [["货币市场基金", 0.4], ["债券型基金", 0.3], ["券商资管计划", 0.2], ["信托计划", 0.06], ["股权直接投资", 0.03], ["其他投资", 0.01]],
  },
  {
    id: "receivable", item: "应收利息及其他应收款", section: "asset", status: "pass", note: "--",
    calibre: "应收利息按权责发生制计提；逾期 90 天以上应收利息已转表外核算。",
    composition: [["贷款应收利息", 0.5], ["债券应收利息", 0.3], ["同业应收利息", 0.1], ["央行存款应收利息", 0.05], ["应收股利", 0.03], ["其他应收款项", 0.02]],
  },
  {
    id: "fixed-asset", item: "固定资产及无形资产", section: "asset", status: "pass", note: "薛城支行迁址装修工程转固",
    calibre: "按原值扣除累计折旧与减值后净额列示；季度内达到预定可使用状态的工程及时转固。",
    composition: [["房屋及建筑物", 0.7], ["营业网点装修", 0.15], ["电子设备", 0.07], ["运输工具", 0.03], ["软件及系统", 0.04], ["其他资产", 0.01]],
  },
  {
    id: "other-asset", item: "其他资产", section: "asset", status: "pass", note: "--",
    calibre: "含委托贷款、代付清算款项及存出保证金；递延所得税资产按可抵扣暂时性差异确认。",
    composition: [["委托贷款", 0.4], ["代付及清算款项", 0.3], ["存出保证金", 0.15], ["递延所得税资产", 0.1], ["预付款项", 0.03], ["其他资产", 0.02]],
  },
  {
    id: "assets-total", item: "资产总计", section: "asset", isTotal: true, status: "pass", note: "资产 = 负债 + 所有者权益，勾稽平衡",
    calibre: "资产总计 = 负债合计 + 所有者权益合计，由校验规则 V01 自动勾稽核对。",
    composition: [["现金及存放中央银行款项", 0.091], ["同业及买入返售资产", 0.07], ["客户贷款及垫款净额", 0.599], ["债券及其他投资", 0.202], ["应收利息及其他应收款", 0.012], ["固定资产及其他资产", 0.026]],
  },
  {
    id: "cb-borrow", item: "向中央银行借款", section: "liab", status: "pass", note: "支小再贷款额度新增",
    calibre: "含支农支小再贷款、再贴现及常备借贷便利，按央行批次台账逐笔核对。",
    composition: [["支农再贷款", 0.5], ["支小再贷款", 0.3], ["再贴现", 0.14], ["常备借贷便利", 0.04], ["紧急再贷款", 0.01], ["其他借款", 0.01]],
  },
  {
    id: "ib-liab", item: "同业存放及拆入资金", section: "liab", status: "pass", note: "季末同业存款季节性回落 5.77%",
    calibre: "含境内外同业存放与拆入款项；同业负债依存度纳入集中度限额监测。",
    composition: [["境内银行存放", 0.5], ["境外机构存放", 0.1], ["同业拆入隔夜", 0.2], ["同业拆入 7 天以上", 0.15], ["卖出票据", 0.04], ["其他同业往来", 0.01]],
  },
  {
    id: "repo-liab", item: "卖出回购金融资产款", section: "liab", status: "pass", note: "--",
    calibre: "按质押式、买断式及票据回购分类；卖出回购余额全额计入流动性匹配率折算。",
    composition: [["债券质押式回购", 0.6], ["债券买断式回购", 0.25], ["票据回购", 0.1], ["同业存单回购", 0.03], ["利率债标的", 0.01], ["其他标的", 0.01]],
  },
  {
    id: "corp-deposit", item: "单位存款", section: "liab", status: "pass", note: "对公活期占比提升 2.1pct",
    calibre: "单位活期按可用余额统计；保证金存款按担保合同逐笔核对，不含受限资金。",
    composition: [["单位活期存款", 0.45], ["单位定期存款（1 年内）", 0.3], ["单位定期存款（1 年以上）", 0.1], ["保证金存款", 0.1], ["单位结构性存款", 0.04], ["协定及其他存款", 0.01]],
  },
  {
    id: "retail-deposit", item: "个人存款", section: "liab", status: "pass", note: "代发工资户迁移带动增长",
    calibre: "个人存款按产品期限分类统计；结构性存款保底收益部分计入存款口径。",
    composition: [["个人活期存款", 0.3], ["个人定期存款（3 个月内）", 0.2], ["个人定期存款（3 月至 1 年）", 0.25], ["个人定期存款（1 年以上）", 0.15], ["个人大额存单", 0.05], ["通知及结构性存款", 0.05]],
  },
  {
    id: "bond-payable", item: "应付债券", section: "liab", status: "pass", note: "季内新发同业存单带动上升",
    calibre: "已发行同业存单及金融债券按面值扣除未摊销发行费用后净额列示。",
    composition: [["同业存单（3 个月内到期）", 0.45], ["同业存单（3 月至 1 年）", 0.3], ["同业存单（1 年以上）", 0.1], ["金融债券", 0.12], ["二级资本工具", 0.02], ["其他工具", 0.01]],
  },
  {
    id: "payable-tax", item: "应付利息及应交税费", section: "liab", status: "pass", note: "--",
    calibre: "应付利息按计提口径与总账核对；应交税费与税务申报表勾稽一致。",
    composition: [["应付利息", 0.6], ["应交增值税", 0.15], ["应交所得税", 0.15], ["应交附加税费", 0.04], ["应付股利", 0.04], ["其他应交款项", 0.02]],
  },
  {
    id: "other-liab", item: "其他负债", section: "liab", status: "pass", note: "--",
    calibre: "含待清算往来、递延收益及其他应付款；临时性挂账超 30 天需出具专项说明。",
    composition: [["待清算往来款项", 0.45], ["递延收益", 0.2], ["其他应付款", 0.25], ["应付职工薪酬", 0.06], ["临时性挂账", 0.03], ["其他负债", 0.01]],
  },
  {
    id: "liab-total", item: "负债合计", section: "liab", isTotal: true, status: "pass", note: "负债分项加总一致",
    calibre: "负债合计 = 各负债分项加总，与上期对比波动处于正常区间。",
    composition: [["向中央银行借款", 0.017], ["同业存放拆入及卖出回购", 0.124], ["单位存款", 0.284], ["个人存款", 0.5], ["应付债券", 0.041], ["应付利息税费及其他负债", 0.034]],
  },
  {
    id: "paid-capital", item: "实收资本及资本公积", section: "equity", status: "pass", note: "报告期内无股权变动",
    calibre: "实收资本与资本公积合计；股权变动情况需在期后事项中补充披露。",
    composition: [["普通股股本", 0.85], ["资本溢价", 0.09], ["其他资本公积", 0.02], ["重估储备", 0.02], ["外币报表折算差额", 0.01], ["股本托管户", 0.01]],
  },
  {
    id: "retained", item: "留存收益及一般风险准备", section: "equity", status: "pass", note: "利润留存带动权益增长",
    calibre: "含盈余公积、一般风险准备及未分配利润；利润分配以股东大会决议为准。",
    composition: [["未分配利润", 0.48], ["一般风险准备", 0.2], ["法定盈余公积", 0.18], ["任意盈余公积", 0.1], ["超额贷款损失准备", 0.03], ["其他留存收益", 0.01]],
  },
  {
    id: "equity-total", item: "所有者权益合计", section: "equity", isTotal: true, status: "pass", note: "权益增幅 3.60%，主要为利润留存",
    calibre: "所有者权益合计 = 实收资本及资本公积 + 留存收益及一般风险准备。",
    composition: [["实收资本", 0.59], ["资本公积", 0.09], ["盈余公积及一般风险准备", 0.16], ["未分配利润", 0.12], ["其他综合收益", 0.03], ["少数股东权益", 0.01]],
  },
];

function buildComposition(current, composition) {
  const rows = [];
  let allocated = 0;
  composition.forEach(([name, share], idx) => {
    if (idx < composition.length - 1) {
      const amount = Math.round(current * share);
      allocated += amount;
      rows.push({ name, amount, share: (amount / current) * 100 });
    }
  });
  const last = composition[composition.length - 1][0];
  const rest = current - allocated;
  rows.push({ name: last, amount: rest, share: (rest / current) * 100 });
  return rows;
}

// 构建资产负债表(指定报告期;revalidated=true 时补录调整后的状态已生效)
export function buildBalanceSheet(periodCode, revalidated) {
  const amounts = AMOUNTS[periodCode];
  if (!amounts) return null;
  const prevCode = prevPeriodOf(periodCode);
  const prevAmounts = prevCode ? AMOUNTS[prevCode] : null;
  const sumOf = (ids, map) => ids.reduce((acc, id) => acc + map[id], 0);

  const currentMap = {
    ...amounts,
    "assets-total": sumOf(ASSET_IDS, amounts),
    "liab-total": sumOf(LIAB_IDS, amounts),
    "equity-total": sumOf(EQUITY_IDS, amounts),
  };
  const prevMap = prevAmounts
    ? {
        ...prevAmounts,
        "assets-total": sumOf(ASSET_IDS, prevAmounts),
        "liab-total": sumOf(LIAB_IDS, prevAmounts),
        "equity-total": sumOf(EQUITY_IDS, prevAmounts),
      }
    : null;

  const rows = ROW_DEFS.map((def) => {
    const current = currentMap[def.id];
    const prev = prevMap ? prevMap[def.id] : null;
    const delta = prev == null ? null : current - prev;
    const deltaPct = prev == null || prev === 0 ? null : ((current - prev) / prev) * 100;
    const share = (current / currentMap["assets-total"]) * 100;
    // 重新校验通过后,贷款净额勾稽差异已补录平账
    const resolved = revalidated && def.id === "loans-net";
    return {
      id: def.id,
      item: def.item,
      section: def.section,
      isTotal: Boolean(def.isTotal),
      current,
      prev,
      delta,
      deltaPct,
      share,
      status: resolved ? "pass" : def.status,
      note: resolved ? "补录调整后与信贷系统已勾稽一致" : def.note,
      calibre: def.calibre,
      compositionRows: buildComposition(current, def.composition),
    };
  });

  return {
    rows,
    totals: {
      assets: currentMap["assets-total"],
      liabilities: currentMap["liab-total"],
      equity: currentMap["equity-total"],
      prevAssets: prevMap ? prevMap["assets-total"] : null,
      prevLiabilities: prevMap ? prevMap["liab-total"] : null,
      prevEquity: prevMap ? prevMap["equity-total"] : null,
    },
    loanProvision: LOAN_PROVISION[periodCode],
    loanBalance: currentMap["loans-net"] + LOAN_PROVISION[periodCode],
    prevLoanBalance: prevMap ? prevMap["loans-net"] + LOAN_PROVISION[prevCode] : null,
    depositBalance: currentMap["corp-deposit"] + currentMap["retail-deposit"],
    prevDepositBalance: prevMap ? prevMap["corp-deposit"] + prevMap["retail-deposit"] : null,
  };
}
