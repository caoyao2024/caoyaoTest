// ⑦ 第 4 页-流动性:近 12 个月折线(3 系列) + 各期限缺口柱状图 + 5 维达标度雷达图
// + 指标明细表 10 行 + 流动性压力测试(补充模块)
import { useEffect } from "react";
import Table from "@/shared/Table";
import Chart from "@nce/eview-react/Chart";
import { useApp } from "../../context.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import { formatPercent, formatSigned } from "../../utils/format.js";
import "./index.css";

// 压力测试列(轻度/中度/重度情景 vs 监管底线)
const STRESS_COLUMNS = [
  { title: "压力情景", key: "scenario", className: "col-item", allowSort: false },
  {
    title: "流动性比例", key: "liquidityRatio", align: "right", width: 100,
    sorter: (a, b) => a.liquidityRatio - b.liquidityRatio,
    render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
  },
  {
    title: "优质充足率", key: "hqlaRatio", align: "right", width: 104, allowSort: false,
    render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
  },
  {
    title: "流动性匹配率", key: "matchRatio", align: "right", width: 112, allowSort: false,
    render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
  },
  {
    title: "结果", key: "status", width: 84, align: "center", allowSort: false,
    render: (value) => <StatusTag status={value} />,
  },
  { title: "情景假设", key: "assumption", className: "col-note", allowSort: false },
];

export default function ReportPageLiquidity({ dataset }) {
  const { isDark, locateTarget } = useApp();
  const { liquidity, supplement } = dataset;
  const chartBase = { a2ui: true, theme: isDark ? "hdesign-dark" : "hdesign-light" };

  // 校验清单「定位」到本页时滚动到对应指标行并高亮
  useEffect(() => {
    if (locateTarget && locateTarget.page === 4 && locateTarget.rowId) {
      const timer = setTimeout(() => {
        const tr = document.querySelector(`.page-body tr[data-row-key="${locateTarget.rowId}"]`);
        if (tr && tr.scrollIntoView) tr.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 160);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [locateTarget]);

  // 近 12 个月 3 个系列(中文键名)
  const lineOption = {
    ...chartBase,
    data: liquidity.monthly.map((m) => ({
      月份: m.month,
      流动性比例: m.liquidityRatio,
      优质流动性资产充足率: m.hqlaRatio,
      流动性匹配率: m.matchRatio,
    })),
    xAxis: { data: "月份", name: "月份" },
    yAxisTitle: "监管指标（%）",
    smooth: true,
  };

  const barOption = {
    ...chartBase,
    data: liquidity.gapBars.map((g) => ({ 期限段: g.band, 期限缺口: g.gap })),
    xAxis: { data: "期限段" },
    yAxisTitle: "期限缺口（百万元）",
  };

  // 雷达 5 维达标度:本行 vs 监管底线(100 为达标线)
  const radarDims = liquidity.radar.dims;
  const radarCurrent = liquidity.radar.current;
  const radarOption = {
    ...chartBase,
    radarMax: 200,
    markLine: 100,
    data: {
      本行达标度: radarDims.reduce((acc, dim, idx) => {
        acc[dim] = radarCurrent[idx];
        return acc;
      }, {}),
      监管底线: radarDims.reduce((acc, dim) => {
        acc[dim] = 100;
        return acc;
      }, {}),
    },
  };

  const indicatorColumns = [
    {
      title: "监管指标", key: "name", className: "col-item", allowSort: false,
      render: (value) => <span className="cell-item">{value}</span>,
    },
    {
      title: "监管要求", key: "requirement", width: 96, align: "center", allowSort: false,
      render: (value) => <span className="cell-req">{value}</span>,
    },
    {
      title: "本期值", key: "current", align: "right", width: 96,
      sorter: (a, b) => a.current - b.current,
      render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
    },
    {
      title: "上期值", key: "prev", align: "right", width: 96, allowSort: false,
      render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
    },
    {
      title: "较上期", key: "delta", align: "right", width: 96,
      sorter: (a, b) => a.current - a.prev - (b.current - b.prev),
      render: (value, rowData, options, row) => (
        <span className="cell-num">{formatSigned(row?.rawData?.current - row?.rawData?.prev)}pct</span>
      ),
    },
    {
      title: "状态", key: "status", width: 88, align: "center", allowSort: false,
      render: (value) => <StatusTag status={value} />,
    },
    {
      title: "备注", key: "note", className: "col-note", allowSort: false,
      render: (value) => (
        <span className="cell-note" title={value}>{value}</span>
      ),
    },
  ];

  return (
    <div className="report-liquidity">
      <div className="section-block">
        <div className="section-head">
          <span className="section-title">近 12 个月流动性监管指标走势</span>
          <span className="section-sub">单位：%｜流动性比例红线 25% · 优质充足率红线 100% · 匹配率红线 100%</span>
        </div>
        <div className="chart-box" style={{ height: "11.5rem" }}>
          <Chart name="LineChart" option={lineOption} />
        </div>
      </div>

      <div className="liquidity-charts">
        <div className="section-block">
          <div className="section-head">
            <span className="section-title">各期限缺口</span>
            <span className="section-sub">单位：百万元｜负值为资金流出缺口</span>
          </div>
          <div className="chart-box" style={{ height: "11rem" }}>
            <Chart name="BarChart" option={barOption} />
          </div>
        </div>
        <div className="section-block">
          <div className="section-head">
            <span className="section-title">流动性监管指标达标度</span>
            <span className="section-sub">5 维 · 内圈为监管底线（100）</span>
          </div>
          <div className="chart-box" style={{ height: "11rem" }}>
            <Chart name="RadarChart" option={radarOption} />
          </div>
        </div>
      </div>

      <div className="liquidity-tables">
        <div className="section-block">
          <div className="section-head">
            <span className="section-title">流动性监管指标明细</span>
            <span className="section-sub">共 10 项 · 本期值可排序 · 状态可筛选</span>
          </div>
          <Table
            size="middle"
            className="liquidity-table"
            columns={indicatorColumns}
            dataset={liquidity.indicators}
            enableZebraCrossing={false}
            width="unset"
            enableColumnCompareUpdate
          />
        </div>

        <div className="section-block">
          <div className="section-head">
            <span className="section-title">流动性压力测试</span>
            <span className="section-sub">季末情景模拟 · 重度情景需启动应急融资预案</span>
          </div>
          <Table
            size="middle"
            className="stress-table"
            columns={STRESS_COLUMNS}
            dataset={supplement.stressTest}
            enableZebraCrossing={false}
            width="unset"
            enableColumnCompareUpdate
          />
        </div>
      </div>
    </div>
  );
}
