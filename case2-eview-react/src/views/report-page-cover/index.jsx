// ④ 第 1 页-封面与汇总:6 张概要指标卡 + 资产结构饼图 + 近 8 个季度资本充足率折线(含监管红线参考线)
// + 报送状态时间线 6 节点 + 贷款五级分类(补充模块)
import Divider from "@nce/eview-react/Divider";
import Timeline from "@/shared/Timeline";
import Table from "@/shared/Table";
import Chart from "@nce/eview-react/Chart";
import { useApp } from "../../context.jsx";
import MetricCard from "../../components/metric-card/index.jsx";
import { formatAmount, formatPercent, formatSigned } from "../../utils/format.js";
import "./index.css";

const CLASSIFICATION_COLUMNS = [
  { title: "五级分类", key: "level", className: "col-item", allowSort: false },
  {
    title: "金额（百万元）", key: "amount", align: "right",
    sorter: (a, b) => a.amount - b.amount,
    render: (value) => <span className="cell-num">{formatAmount(value)}</span>,
  },
  {
    title: "占比", key: "share", align: "right",
    sorter: (a, b) => a.share - b.share,
    render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
  },
  {
    title: "较上期", key: "prevShareDelta", align: "right", width: 88, allowSort: false,
    render: (value) => <span className="cell-num">{formatSigned(value)}pct</span>,
  },
  { title: "备注", key: "note", className: "col-note", allowSort: false },
];

export default function ReportPageCover({ dataset }) {
  const { isDark, submitted, revalidated, failedCount } = useApp();
  const { cover, capital, balance, supplement } = dataset;
  const chartBase = { a2ui: true, theme: isDark ? "hdesign-dark" : "hdesign-light" };

  const pieOption = {
    ...chartBase,
    data: cover.assetPie,
    title: { text: "资产结构", subtext: `总资产 ${formatAmount(balance.totals.assets)} 百万元` },
    legendPosition: "centerRight",
  };

  // 3 个系列:核心一级 / 一级 / 总资本;上下两条参考线为监管红线(总资本 10.50 / 核心一级 7.50)
  const lineOption = {
    ...chartBase,
    data: capital.history.map((h) => ({
      季度: h.quarter,
      核心一级: h.coreTier1,
      一级: h.tier1,
      总资本: h.total,
    })),
    xAxis: { data: "季度", name: "报告期" },
    yAxisTitle: "资本充足率（%）",
    smooth: true,
    markLine: { top: 10.5, bottom: 7.5 },
  };

  const timelineItems = cover.timeline.map((node, idx) => {
    let color = "green";
    if (idx === 4) color = submitted ? "green" : "blue";
    if (idx === 5) color = submitted ? "green" : "gray";
    let desc = node.desc;
    let time = node.time;
    if (idx === 3) {
      desc = revalidated
        ? `${node.desc}，重新校验后失败项已清零`
        : `${node.desc}，存在 ${failedCount} 项失败`;
    }
    if (idx === 4 && submitted) desc = "复核岗完成复核并确认报送";
    if (idx === 5 && submitted) {
      time = "2026-10-13 10:05";
      desc = "分管行长签批完成，已报送华川银保监分局";
    }
    return {
      key: node.title,
      color,
      children: (
        <div className="tl-node">
          <div className="tl-head">
            <span className="tl-title">{node.title}</span>
            <span className="tl-time">{time}</span>
          </div>
          <div className="tl-desc">{desc}</div>
        </div>
      ),
    };
  });

  return (
    <div className="report-cover">
      <div className="cover-metrics">
        {cover.metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <Divider />

      <div className="cover-charts">
        <div className="section-block">
          <div className="section-head">
            <span className="section-title">资产结构</span>
            <span className="section-sub">单位：百万元</span>
          </div>
          <div className="chart-box" style={{ height: "12.5rem" }}>
            <Chart name="PieChart" option={pieOption} />
          </div>
        </div>
        <div className="section-block">
          <div className="section-head">
            <span className="section-title">近 8 个季度资本充足率</span>
            <span className="section-sub">参考线：核心一级 7.50% / 总资本 10.50%</span>
          </div>
          <div className="chart-box" style={{ height: "12.5rem" }}>
            <Chart name="LineChart" option={lineOption} />
          </div>
        </div>
      </div>

      <Divider />

      <div className="cover-bottom">
        <div className="section-block cover-timeline-block">
          <div className="section-head">
            <span className="section-title">报送状态时间线</span>
            <span className="section-sub">编制 3 人 → 复核 2 人 → 分管行长签批</span>
          </div>
          <Timeline items={timelineItems} className="cover-timeline-list" />
        </div>

        <div className="section-block cover-classification-block">
          <div className="section-head">
            <span className="section-title">贷款五级分类</span>
            <span className="section-sub">
              不良（次级+可疑+损失）{formatAmount(supplement.loanClassification.nplAmount)} 百万元 · 不良率 {formatPercent(supplement.loanClassification.nplRatio)}
            </span>
          </div>
          <Table
            size="middle"
            className="classification-table"
            columns={CLASSIFICATION_COLUMNS}
            dataset={supplement.loanClassification.rows}
            enableZebraCrossing={false}
            width="unset"
            enableColumnCompareUpdate
          />
        </div>
      </div>
    </div>
  );
}
