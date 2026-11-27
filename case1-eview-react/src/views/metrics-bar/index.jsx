// 区块② 通栏指标条：6 张指标卡（越限卡带警示标签）+ 升级风险事件标签
import Tag from "@/shared/Tag";
import { IconPlusIcDigitalPowerDpTimer, IconPlusIcDigitalPowerHumidity, IconPlusIcIctNavigateToPanel, IconPlusIcPublicAlert, IconPlusIcPublicDashboard, IconPlusIcPublicHeartWaveform, IconPlusIcPublicHourglass, IconPlusIcPublicSortUp } from '@hui/icon-plus';
import MetricCard from "../../components/metric-card/index.jsx";
import { METRIC_META } from "../../mock/tunnel.jsx";
import "./index.css";

export default function MetricsBar({ stream, riskCount }) {
  const m = stream.metrics;
  return (
    <div className="metrics-zone">
      <div className="metrics-head">
        <span className="metrics-title">
          <IconPlusIcPublicSortUp iconSize="0.875rem" iconColor={['currentcolor']} />
          今日运行指标 · {stream.section}
        </span>
        {riskCount > 0 ? (
          <Tag color="error" className="metrics-risk-tag">
            <IconPlusIcPublicAlert iconSize="0.75rem" iconColor={['currentcolor']} />
            风险事件 × {riskCount}
          </Tag>
        ) : null}
      </div>
      <div className="metrics-grid">
        <MetricCard
          icon={<IconPlusIcPublicHeartWaveform iconSize="0.875rem" iconColor={['currentcolor']} />}
          label="今日事件数"
          value={m.todayCount}
          unit="条"
          sub={`较昨日 +${METRIC_META.yesterdayDelta} 条`}
        />
        <MetricCard
          icon={<IconPlusIcPublicHourglass iconSize="0.875rem" iconColor={['currentcolor']} />}
          label="未确认事件"
          value={m.unconfirmed}
          unit="条"
          sub={`其中紧急 ${m.criticalPending} 条`}
        />
        <MetricCard
          icon={<IconPlusIcDigitalPowerDpTimer iconSize="0.875rem" iconColor={['currentcolor']} />}
          label="平均确认时长"
          value={METRIC_META.avgConfirmMinutes}
          unit="分钟"
          sub="目标 ≤ 10 分钟"
        />
        <MetricCard
          icon={<IconPlusIcIctNavigateToPanel iconSize="0.875rem" iconColor={['currentcolor']} />}
          label="当前掘进环号"
          value={m.latestRing}
          unit="环"
          sub={`${stream.section} · 正常掘进`}
        />
        <MetricCard
          icon={<IconPlusIcDigitalPowerHumidity iconSize="0.875rem" iconColor={['currentcolor']} />}
          label="地表沉降最大值"
          value={m.maxSettlement}
          unit="mm"
          sub={`报警值 ${METRIC_META.settlement.limit}mm · ${m.maxSettlementPoint}`}
          tone={m.maxSettlement > METRIC_META.settlement.limit ? "danger" : undefined}
          tag={m.maxSettlement > METRIC_META.settlement.limit ? { color: "error", text: "超限" } : undefined}
        />
        <MetricCard
          icon={<IconPlusIcPublicDashboard iconSize="0.875rem" iconColor={['currentcolor']} />}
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
