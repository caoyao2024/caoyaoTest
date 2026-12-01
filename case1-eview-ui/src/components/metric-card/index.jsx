// 指标条卡片（今日事件数 / 未确认 / 平均确认时长 / 环号 / 沉降最大值 / 刀盘扭矩）
import Tag from "@cloudsop/eview-ui/Tag";
import { SvgIcon } from "@/shared/SvgIcon";
import "./index.css";

export default function MetricCard({ icon, label, value, unit, sub, tag, tone }) {
  return (
    <div className={`metric-card${tone ? " is-" + tone : ""}`}>
      <div className="metric-top">
        <span className="metric-label">
          <SvgIcon src={icon} size="0.875rem" />
          {label}
        </span>
        {tag ? <Tag type="status" color={tag.color}>{tag.text}</Tag> : null}
      </div>
      <div className="metric-value">
        {value}
        <span className="metric-unit">{unit}</span>
      </div>
      <div className="metric-sub">{sub}</div>
    </div>
  );
}
