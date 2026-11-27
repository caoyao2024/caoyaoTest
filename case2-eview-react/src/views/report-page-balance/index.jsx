// ⑤ 第 2 页-资产负债表:22 行报表表格,金额与增减幅列可排序,校验状态可筛选,行展开查看口径说明与 6 行构成明细
// + 资产负债期限结构(补充模块)
import { useEffect } from "react";
import Table from "@/shared/Table";
import { useApp } from "../../context.jsx";
import { prevPeriodOf } from "../../mock/balanceSheet.js";
import { periodLabel } from "../../mock/reportMeta.js";
import StatusTag from "../../components/status-tag/index.jsx";
import { formatAmount, formatDeltaAmount, formatDeltaPercent, formatPercent, formatSigned } from "../../utils/format.js";
import "./index.css";

// 期限结构列(资产/负债合计与资产负债表勾稽一致)
const TERM_COLUMNS = [
  { title: "期限段", key: "band", className: "col-item", allowSort: false },
  {
    title: "资产", key: "assets", align: "right",
    sorter: (a, b) => a.assets - b.assets,
    render: (value) => <span className="cell-num">{formatAmount(value)}</span>,
  },
  {
    title: "负债", key: "liabilities", align: "right",
    sorter: (a, b) => a.liabilities - b.liabilities,
    render: (value) => <span className="cell-num">{formatAmount(value)}</span>,
  },
  {
    title: "缺口", key: "gap", align: "right",
    sorter: (a, b) => a.gap - b.gap,
    render: (value) => <span className="cell-num">{formatSigned(value, 2)}</span>,
  },
  {
    title: "缺口率", key: "gapRate", align: "right",
    sorter: (a, b) => a.gapRate - b.gapRate,
    render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
  },
  { title: "风险提示", key: "hint", className: "col-note", allowSort: false },
];

export default function ReportPageBalance({ dataset }) {
  const { locateTarget } = useApp();
  const { balance, supplement, periodCode } = dataset;

  // 校验清单「定位」到本页时:滚动到可视区域
  useEffect(() => {
    if (locateTarget && locateTarget.page === 2 && locateTarget.rowId) {
      const timer = setTimeout(() => {
        const tr = document.querySelector(`.page-body tr[data-row-key="${locateTarget.rowId}"]`);
        if (tr && tr.scrollIntoView) tr.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 160);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [locateTarget]);

  const columns = [
    {
      title: "项目", key: "item", className: "col-item", allowSort: false,
      render: (value, rowData, options, row) => (
        <span className={`cell-item ${row?.rawData?.isTotal ? "cell-strong" : ""}`}>{value}</span>
      ),
    },
    {
      title: "本期", key: "current", align: "right",
      sorter: (a, b) => a.current - b.current,
      render: (value, rowData, options, row) => (
        <span className={`cell-num ${row?.rawData?.isTotal ? "cell-strong" : ""}`}>{formatAmount(value)}</span>
      ),
    },
    {
      title: `上期`, key: "prev", align: "right", allowSort: false,
      render: (value, rowData, options, row) => (
        <span className={`cell-num ${row?.rawData?.isTotal ? "cell-strong" : ""}`}>
          {value == null ? "--" : formatAmount(value)}
        </span>
      ),
    },
    {
      title: "增减额", key: "delta", align: "right",
      sorter: (a, b) => (a.delta == null ? 0 : a.delta) - (b.delta == null ? 0 : b.delta),
      render: (value) => (
        <span className="cell-num">{value == null ? "--" : formatDeltaAmount(value)}</span>
      ),
    },
    {
      title: "增减幅", key: "deltaPct", align: "right",
      sorter: (a, b) => (a.deltaPct == null ? 0 : a.deltaPct) - (b.deltaPct == null ? 0 : b.deltaPct),
      render: (value) => (
        <span className="cell-num">{value == null ? "--" : formatDeltaPercent(value)}</span>
      ),
    },
    {
      title: "占比", key: "share", align: "right", allowSort: false,
      render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
    },
    {
      title: "校验状态", key: "status", width: 96, align: "center", allowSort: false,
      render: (value) => <StatusTag status={value} />,
    },
    {
      title: "备注", key: "note", className: "col-note", allowSort: false,
      render: (value) => (
        <span className="cell-note" title={value === "--" ? undefined : value}>{value}</span>
      ),
    },
  ];

  const compositionColumns = [
    { title: "构成项目", key: "name", className: "col-item", allowSort: false },
    {
      title: "金额（百万元）", key: "amount", align: "right",
      sorter: (a, b) => a.amount - b.amount,
      render: (value) => <span className="cell-num">{formatAmount(value)}</span>,
    },
    {
      title: "占比", key: "share", align: "right", allowSort: false,
      render: (value) => <span className="cell-num">{formatPercent(value)}</span>,
    },
  ];

  const statusCount = (status) => balance.rows.filter((r) => r.status === status).length;

  return (
    <div className="report-balance">
      <div className="page-title-row">
        <div className="page-title-main">
          <span className="page-title">资产负债表</span>
          <span className="page-title-sub">
            单位：百万元｜上期 = {periodLabel(prevPeriodOf(periodCode))}｜点击行首展开口径说明与构成明细
          </span>
        </div>
        <div className="page-title-extra">
          <span className="legend-item"><StatusTag status="pass" /> {statusCount("pass")}</span>
          <span className="legend-item"><StatusTag status="warning" /> {statusCount("warning")}</span>
          <span className="legend-item"><StatusTag status="fail" /> {statusCount("fail")}</span>
        </div>
      </div>

      <Table
        className="balance-table"
        size="middle"
        columns={columns}
        dataset={balance.rows}
        enableZebraCrossing={false}
        width="unset"
        enableColumnCompareUpdate
        enableRowExpand
        onRowExpend={(row) => {
          const record = row?.rawData;
          if (!record) return null;
          return (
            <div className="balance-expand">
              <div className="balance-expand-calibre">
                <span className="expand-label">口径说明</span>
                <span className="expand-text">{record.calibre}</span>
              </div>
              <div className="balance-expand-composition">
                <span className="expand-label">构成明细</span>
                <Table
                  size="small"
                  className="composition-table"
                  columns={compositionColumns}
                  dataset={record.compositionRows}
                  enableZebraCrossing={false}
                  width="unset"
                  enableColumnCompareUpdate
                />
              </div>
            </div>
          );
        }}
      />

      <div className="section-block balance-term-block">
        <div className="section-head">
          <span className="section-title">资产负债期限结构</span>
          <span className="section-sub">
            按剩余期限重定｜资产合计 {formatAmount(supplement.termStructure.assetTotal)} 百万元 · 负债合计 {formatAmount(supplement.termStructure.liabilityTotal)} 百万元
          </span>
        </div>
        <Table
          size="middle"
          className="term-table"
          columns={TERM_COLUMNS}
          dataset={supplement.termStructure.rows}
          enableZebraCrossing={false}
          width="unset"
          enableColumnCompareUpdate
        />
      </div>
    </div>
  );
}
