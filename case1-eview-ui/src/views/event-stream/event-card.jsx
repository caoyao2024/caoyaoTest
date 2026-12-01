// 事件卡：时间 / 环号 / 类型 / 级别 / 监测值进度条 / 测点 / 状态 / 责任人 / 按钮组（确认·派单·忽略）
import Tag from "@cloudsop/eview-ui/Tag";
import Button from "@cloudsop/eview-ui/Button";
import ProgressBar from "@cloudsop/eview-ui/ProgressBar";
import { SvgIcon } from "@/shared/SvgIcon";
import LevelTag from "../../components/level-tag/index.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import { TYPE_MAP } from "../../constants/stream-meta.js";
import { percentOf } from "../../utils/stream.js";

export default function EventCard({ event, stream, onConfirm, onDispatch, onIgnore }) {
  const type = TYPE_MAP[event.type];
  const pct = percentOf(event.monitorValue, event.thresholdValue);
  const over = event.monitorValue >= event.thresholdValue;
  const selected = stream.selectedEventId === event.eventId;
  const isNew = stream.newIds.includes(event.eventId);
  const pending = event.disposalStatus === "pending";
  const isTarget = stream.dispatchTargetId === event.eventId;

  const stop = (fn) => (e) => {
    e.stopPropagation();
    fn(event);
  };

  return (
    <article
      className={`event-card${selected ? " is-selected" : ""}${isTarget ? " is-target" : ""}`}
      onClick={() => stream.selectEvent(event.eventId)}
    >
      <div className="ec-top">
        {isNew ? <span className="ec-new">新</span> : null}
        <span className="ec-time">
          <SvgIcon src="clock" size="0.875rem" />
          {event.occurTime.slice(11)}
        </span>
        <span className="ec-ring">环号 {event.ringNo}</span>
        <Tag className="ec-type">
          <SvgIcon src={type.icon} size="0.75rem" />
          {type.label}
        </Tag>
        <LevelTag level={event.level} />
        <span className="ec-id">{event.eventId}</span>
        <span className="ec-status">
          <StatusTag status={event.disposalStatus} />
        </span>
      </div>

      <p className="ec-desc">{event.description}</p>

      <div className="ec-bar">
        <div className="ec-bar-head">
          <span className="ec-bar-metric">{event.metricName} · 阈值对照</span>
          <span className="ec-bar-vals">
            <b>{event.monitorValue}</b>
            {event.unit}
            <i className="ec-bar-sep">/</i>
            阈值 {event.thresholdValue}
            {event.unit}
          </span>
        </div>
        <ProgressBar
          current={pct}
          format="percent"
          barStyle={over ? { background: "var(--error, #d93026)" } : undefined}
        />
      </div>

      <div className="ec-bottom">
        <span className="ec-point">
          <SvgIcon src="map-pin" size="0.875rem" />
          {event.pointId} · {event.pointName}
        </span>
        <span className="ec-owner">责任人 {event.owner}</span>
        <div className="ec-actions" onClick={(e) => e.stopPropagation()}>
          <Button size="small" disabled={!pending} onClick={stop(onConfirm)} text="确认" />
          <Button size="small" status="primary" onClick={stop(onDispatch)} text="派单" />
          <Button size="small" onClick={stop(onIgnore)} text="忽略" />
        </div>
      </div>
    </article>
  );
}
