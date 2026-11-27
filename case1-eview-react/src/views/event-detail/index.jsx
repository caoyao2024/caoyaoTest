// 区块⑥ 选中事件详情：描述 / 监测值大数字 / 超标倍数进度条 / 测点信息 6 项 / 近 24h 折线图（3 系列）
import Tag from "@/shared/Tag";
import { IconPlusIcBpitTargetPageDisplay, IconPlusIcIctPointer } from '@hui/icon-plus';
import SimpleProgress from "../../components/simple-progress/index.jsx";
import Divider from "@nce/eview-react/Divider";
import Chart from "@nce/eview-react/Chart";
import SectionCard from "../../components/section-card/index.jsx";
import { useApp } from "../../context.jsx";
import { buildTrend24h, percentOf } from "../../utils/stream.js";
import "./index.css";

const POINT_FIELDS = [
  ["pointId", "测点编号"],
  ["pointName", "测点名称"],
  ["monitorCategory", "监测类别"],
  ["mileage", "所在里程"],
  ["depth", "测点埋深"],
  ["initialValue", "初始值"],
];

export default function EventDetail({ event }) {
  const { isDark } = useApp();
  const chartBase = { a2ui: true, theme: isDark ? "hdesign-dark" : "hdesign-light" };
  if (!event) {
    return (
      <SectionCard title="选中事件详情" icon={<IconPlusIcBpitTargetPageDisplay iconSize="1rem" iconColor={['currentcolor']} />} className="event-detail">
        <div className="panel-hint">
          <IconPlusIcIctPointer iconSize="1.5rem" iconColor={['currentcolor']} />
          <p>尚未选中事件</p>
          <span>点击左侧事件流中的任意事件卡，此处将展示该事件的监测详情、超标倍数与同测点 24 小时趋势。</span>
        </div>
      </SectionCard>
    );
  }

  const pct = percentOf(event.monitorValue, event.thresholdValue);
  const ratio = (event.monitorValue / event.thresholdValue).toFixed(2);
  const over = event.monitorValue >= event.thresholdValue;
  const warnValue = Math.round(event.thresholdValue * 0.85 * 10) / 10;
  const trendOption = {
    ...chartBase,
    data: buildTrend24h(event),
    xAxis: { data: "时间", name: "时间" },
    yAxisTitle: `${event.metricName} (${event.unit})`,
    smooth: true,
  };

  return (
    <SectionCard
      title="选中事件详情"
      icon={<IconPlusIcBpitTargetPageDisplay iconSize="1rem" iconColor={['currentcolor']} />}
      className="event-detail"
      extra={<span className="detail-extra">{event.eventId}</span>}
    >
      <p className="detail-desc">{event.description}</p>

      <div className="detail-hero">
        <div className="detail-hero-num">
          <span className="detail-num">{event.monitorValue}</span>
          <span className="detail-num-unit">{event.unit}</span>
        </div>
        <div className="detail-hero-side">
          <Tag color={over ? "error" : "success"}>{over ? "超限" : "未超限"}</Tag>
          <div className="detail-ratio">
            超标倍数 <b>{ratio}</b> 倍
          </div>
          <div className="detail-threshold">
            报警值 {event.thresholdValue}
            {event.unit} · 预警值 {warnValue}
            {event.unit}
          </div>
        </div>
      </div>

      <div className="detail-exceed">
        <div className="detail-exceed-head">
          <span>监测值 / 报警值</span>
          <span>{ratio} 倍</span>
        </div>
        <SimpleProgress percent={pct} status={over ? "exception" : "normal"} format={(p) => `${p}%`} />
      </div>

      <div className="detail-points">
        {POINT_FIELDS.map(([key, label]) => (
          <div className="detail-point-item" key={key}>
            <span className="dp-label">{label}</span>
            <span className="dp-value">{event.point[key]}</span>
          </div>
        ))}
      </div>

      <Divider orientation="left" className="detail-divider">
        近 24 小时同测点趋势
      </Divider>

      <div className="detail-chart">
        <Chart name="LineChart" option={trendOption} style={{ height: "15rem" }} />
      </div>
    </SectionCard>
  );
}
