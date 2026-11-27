// 概要指标卡 — 封面汇总用(指标名/数值/单位/较上期趋势)
import { formatAmount, formatSigned } from "../../utils/format.js";
import "./index.css";

export default function MetricCard({ metric }) {
  const trendPositive = metric.semantic === "positive";
  const trendText =
    metric.trend == null ? "--" : `${formatSigned(metric.trend)}${metric.trendUnit}`;
  return (
    <div className="metric-card">
      <div className="metric-card-head">
        {metric.icon}
        <span className="metric-card-label">{metric.label}</span>
      </div>
      <div className="metric-card-value">
        {formatAmount(metric.value)}
        <span className="metric-card-unit">{metric.unit}</span>
      </div>
      <div className="metric-card-foot">
        <span className="metric-card-sub">{metric.sub}</span>
        <span className={`metric-card-trend ${trendPositive ? "trend-positive" : "trend-negative"}`}>
          {metric.trendIcon}
          {trendText}
        </span>
      </div>
    </div>
  );
}
