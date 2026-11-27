// 事件卡：时间 / 环号 / 类型 / 级别 / 监测值进度条 / 测点 / 状态 / 责任人 / 按钮组（确认·派单·忽略）
import Tag from "@/shared/Tag";
import { IconPlusIcPublicClock, IconPlusIcPublicMappinOnMap } from '@hui/icon-plus';
import Button from "@nce/eview-react/Button";
import SimpleProgress from "../../components/simple-progress/index.jsx";
import LevelTag from "../../components/level-tag/index.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import { TYPE_MAP } from "../../constants/stream-meta.jsx";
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
          <IconPlusIcPublicClock iconSize="0.875rem" iconColor={['currentcolor']} />
          {event.occurTime.slice(11)}
        </span>
        <span className="ec-ring">环号 {event.ringNo}</span>
        <Tag className="ec-type">
          {type.icon}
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
        <SimpleProgress
          percent={pct}
          size="small"
          status={over ? "exception" : "normal"}
          format={(p) => `${p}%`}
        />
      </div>

      <div className="ec-bottom">
        <span className="ec-point">
          <IconPlusIcPublicMappinOnMap iconSize="0.875rem" iconColor={['currentcolor']} />
          {event.pointId} · {event.pointName}
        </span>
        <span className="ec-owner">责任人 {event.owner}</span>
        <div className="ec-actions" onClick={(e) => e.stopPropagation()}>
          <Button size="small" disabled={!pending} text="确认" onClick={stop(onConfirm)} />
          <Button size="small" status="primary" text="派单" onClick={stop(onDispatch)} />
          <Button size="small" text="忽略" onClick={stop(onIgnore)} />
        </div>
      </div>
    </article>
  );
}
