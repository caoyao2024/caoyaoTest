// 区块② 通栏指标条：6 张指标卡（越限卡带警示标签）+ 升级风险事件标签
import Tag from "@cloudsop/eview-ui/Tag";
import { SvgIcon } from "@/shared/SvgIcon";
import MetricCard from "../../components/metric-card/index.jsx";
import { METRIC_META } from "../../mock/tunnel.js";
import "./index.css";

export default function MetricsBar({ stream, riskCount }) {
  const m = stream.metrics;
  return (
    <div className="metrics-zone">
      <div className="metrics-head">
        <span className="metrics-title">
          <SvgIcon src="trending-up" size="0.875rem" />
          今日运行指标 · {stream.section}
        </span>
        {riskCount > 0 ? (
          <Tag type="status" color="danger" className="metrics-risk-tag">
            <SvgIcon src="triangle-alert" size="0.75rem" />
            风险事件 × {riskCount}
          </Tag>
        ) : null}
      </div>
      <div className="metrics-grid">
        <MetricCard
          icon="activity"
          label="今日事件数"
          value={m.todayCount}
          unit="条"
          sub={`较昨日 +${METRIC_META.yesterdayDelta} 条`}
        />
        <MetricCard
          icon="hourglass"
          label="未确认事件"
          value={m.unconfirmed}
          unit="条"
          sub={`其中紧急 ${m.criticalPending} 条`}
        />
        <MetricCard
          icon="timer"
          label="平均确认时长"
          value={METRIC_META.avgConfirmMinutes}
          unit="分钟"
          sub="目标 ≤ 10 分钟"
        />
        <MetricCard
          icon="compass"
          label="当前掘进环号"
          value={m.latestRing}
          unit="环"
          sub={`${stream.section} · 正常掘进`}
        />
        <MetricCard
          icon="droplets"
          label="地表沉降最大值"
          value={m.maxSettlement}
          unit="mm"
          sub={`报警值 ${METRIC_META.settlement.limit}mm · ${m.maxSettlementPoint}`}
          tone={m.maxSettlement > METRIC_META.settlement.limit ? "danger" : undefined}
          tag={m.maxSettlement > METRIC_META.settlement.limit ? { color: "danger", text: "超限" } : undefined}
        />
        <MetricCard
          icon="gauge"
          label="刀盘扭矩"
          value={METRIC_META.torque.value}
          unit="kN·m"
          sub={`限值 ${METRIC_META.torque.limit} kN·m · ${METRIC_META.torque.deviation}%`}
          tone={METRIC_META.torque.deviation > 80 ? "warn" : undefined}
          tag={METRIC_META.torque.deviation > 80 ? { color: "warning", text: "接近限值" } : undefined}
        />
      </div>
    </div>
  );
}
