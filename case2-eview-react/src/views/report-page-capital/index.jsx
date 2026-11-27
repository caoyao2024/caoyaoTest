// ⑥ 第 3 页-资本充足率:子弹图(3 项指标对监管红线与内部目标,悬浮显示与红线差距) + RWA 构成饼图
// + 资本明细 10 行 + 资本工具与补充计划(补充模块)
import Table from "@/shared/Table";
import Tag from "@/shared/Tag";
import Chart from "@nce/eview-react/Chart";
import { useApp } from "../../context.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import { CAPITAL_PLAN_STATUS } from "../../mock/supplements.js";
import { formatAmount, formatPercent } from "../../utils/format.js";
import "./index.css";

const NET_ROW_KEYS = ["核心一级资本净额", "一级资本净额", "资本净额"];

// 资本工具与补充计划列
const PLAN_COLUMNS = [
  { title: "资本工具", key: "tool", className: "col-item", allowSort: false },
  { title: "发行日期", key: "issueDate", width: 96, align: "center", allowSort: false },
  { title: "到期日期", key: "maturity", width: 110, align: "center", allowSort: false },
  {
    title: "金额（百万元）", key: "amount", align: "right", width: 120,
    sorter: (a, b) => a.amount - b.amount,
    render: (value) => <span className="cell-num">{formatAmount(value)}</span>,
  },
  { title: "剩余期限", key: "remaining", width: 96, align: "center", allowSort: false },
  { title: "资本层级", key: "tier", width: 120, allowSort: false },
  {
    title: "状态", key: "status", width: 92, align: "center", allowSort: false,
    render: (value) => {
      const conf = CAPITAL_PLAN_STATUS[value];
      return conf ? <Tag color={conf.color}>{conf.label}</Tag> : "—";
    },
  },
];

export default function ReportPageCapital({ dataset }) {
  const { isDark } = useApp();
  const { capital, supplement } = dataset;
  const bullets = capital.bullets;
  const chartBase = { a2ui: true, theme: isDark ? "hdesign-dark" : "hdesign-light" };

  // 子弹图:柱=实际值;红刻度=监管红线;背景双色带=红线以下(错误区)与红线至内部目标(达标区)
  const bulletOption = {
    ...chartBase,
    data: bullets.map((b) => ({ 指标: b.name, 本期值: b.actual })),
    xAxis: { data: "指标" },
    yAxisTitle: "比率（%）",
    direction: "horizontal",
    markLine: { data: bullets.map((b) => b.redLine), name: "error" },
    background: [
      { name: "error", data: bullets.map((b) => b.redLine) },
      { name: "success", data: bullets.map((b) => b.target - b.redLine) },
    ],
    tooltip: {
      formatter: (params) => {
        const b = bullets[params.dataIndex];
        if (!b) return "";
        const gap = (b.actual - b.redLine).toFixed(2);
        const targetGap = b.actual - b.target;
        return (
          `<div style="font-weight:600;margin-bottom:4px">${b.name}</div>` +
          `<div>实际值：${b.actual.toFixed(2)}%</div>` +
          `<div>监管红线：${b.redLine.toFixed(2)}%（高于红线 ${gap} 个百分点）</div>` +
          `<div>内部目标：${b.target.toFixed(2)}%（${
            targetGap >= 0 ? "已达成" : `距目标 ${Math.abs(targetGap).toFixed(2)} 个百分点`
          }）</div>`
        );
      },
    },
  };

  const rwaPieOption = {
    ...chartBase,
    data: capital.rwa.composition.map((c) => ({ name: c.name, value: c.value })),
    title: { text: "RWA 构成", subtext: `合计 ${formatAmount(capital.rwa.total)} 百万元` },
    legendPosition: "bottomCenter",
  };

  const detailColumns = [
    {
      title: "项目", key: "item", className: "col-item", allowSort: false,
      render: (value, rowData, options, row) => (
        <span className={`cell-item ${NET_ROW_KEYS.indexOf(row?.rawData?.item) >= 0 ? "cell-strong" : ""}`}>{value}</span>
      ),
    },
    {
      title: "金额（百万元）", key: "amount", align: "right",
      sorter: (a, b) => a.amount - b.amount,
      render: (value, rowData, options, row) => (
        <span className={`cell-num ${NET_ROW_KEYS.indexOf(row?.rawData?.item) >= 0 ? "cell-strong" : ""}`}>
          {formatAmount(value)}
        </span>
      ),
    },
    {
      title: "占 RWA 比重", key: "ratioOfRwa", align: "right",
      sorter: (a, b) => a.ratioOfRwa - b.ratioOfRwa,
      render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
    },
    {
      title: "监管红线", key: "redLine", align: "right", width: 90, allowSort: false,
      render: (value) => <span className="cell-num">{value == null ? "—" : formatPercent(value)}</span>,
    },
    {
      title: "达标状态", key: "status", width: 92, align: "center", allowSort: false,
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
    <div className="report-capital">
      <div className="section-block">
        <div className="section-head">
          <span className="section-title">资本充足率子弹图</span>
          <span className="section-sub">
            红线：核心一级 7.50% / 一级 8.50% / 总资本 10.50%｜内部目标：11.00% / 12.00% / 15.00%｜悬浮查看与红线差距
          </span>
        </div>
        <div className="chart-box" style={{ height: "11rem" }}>
          <Chart name="BulletChart" option={bulletOption} />
        </div>
      </div>

      <div className="capital-lower">
        <div className="section-block capital-pie">
          <div className="section-head">
            <span className="section-title">风险加权资产构成</span>
            <span className="section-sub">单位：百万元</span>
          </div>
          <div className="chart-box" style={{ height: "14.5rem" }}>
            <Chart name="PieChart" option={rwaPieOption} />
          </div>
        </div>

        <div className="section-block capital-table-block">
          <div className="section-head">
            <span className="section-title">资本明细</span>
            <span className="section-sub">共 10 项 · 金额与占比可排序</span>
          </div>
          <Table
            size="middle"
            className="capital-table"
            columns={detailColumns}
            dataset={capital.detail}
            enableZebraCrossing={false}
            width="unset"
            enableColumnCompareUpdate
          />
        </div>
      </div>

      <div className="section-block capital-plan-block">
        <div className="section-head">
          <span className="section-title">资本工具与补充计划</span>
          <span className="section-sub">
            在存续工具 2,809 百万元（二级资本债 802 / 无固定期限 987 / 超额准备 1,020）· 期后待发行 1,200 百万元
          </span>
        </div>
        <Table
          size="middle"
          className="capital-plan-table"
          columns={PLAN_COLUMNS}
          dataset={supplement.capitalPlan}
          enableZebraCrossing={false}
          width="unset"
          enableColumnCompareUpdate
        />
      </div>
    </div>
  );
}
