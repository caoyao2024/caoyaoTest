// 区块⑤ 流内聚合卡：同一测点连续事件聚合（原生折叠实现，展开后为该测点事件折叠列表）
import { useState } from "react";
import Tag from "@cloudsop/eview-ui/Tag";
import DivMessage from "@cloudsop/eview-ui/DivMessage";
import { SvgIcon } from "@/shared/SvgIcon";
import LevelTag from "../../components/level-tag/index.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import { TYPE_MAP } from "../../constants/stream-meta.js";

export default function AggregateCard({ group, stream, onIgnore }) {
  const [expanded, setExpanded] = useState(false);
  const [toast, setToast] = useState(null);
  const newest = group[0];
  const oldest = group[group.length - 1];
  const type = TYPE_MAP[newest.type];
  const pendingCount = group.filter((ev) => ev.disposalStatus === "pending").length;
  const dominantLevel = group.some((ev) => ev.level === "critical")
    ? "critical"
    : group.some((ev) => ev.level === "major")
      ? "major"
      : "minor";

  const showToast = (type, text) => {
    setToast({ type, text, id: Date.now() });
  };

  return (
    <article className={`agg-card${expanded ? " is-expanded" : ""}`}>
      {toast ? (
        <DivMessage
          key={toast.id}
          display
          type={toast.type}
          text={toast.text}
          disposeTimeOut={3000}
          onClose={() => setToast(null)}
        />
      ) : null}
      <div className="agg-head" onClick={() => setExpanded((v) => !v)}>
        <span className="agg-count">{group.length}</span>
        <div className="agg-info">
          <div className="agg-title">
            <SvgIcon src="map-pin" size="0.875rem" />
            {newest.pointId} · {newest.pointName}
          </div>
          <div className="agg-meta">
            同一测点连续 {group.length} 条事件 · 首 {oldest.occurTime.slice(11)} / 末 {newest.occurTime.slice(11)} · 待确认 {pendingCount} 条
          </div>
        </div>
        <Tag className="agg-type">
          <SvgIcon src={type.icon} size="0.75rem" />
          {type.label}
        </Tag>
        <LevelTag level={dominantLevel} />
        <button
          type="button"
          className="agg-toggle"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
        >
          {expanded ? "收起" : "展开"}
          <SvgIcon src={expanded ? "chevron-up" : "chevron-down"} size="0.875rem" />
        </button>
      </div>

      {expanded ? (
        <div className="agg-list">
          {group.map((ev) => (
            <div className="agg-row" key={ev.eventId}>
              <span className="agg-row-time">{ev.occurTime.slice(11)}</span>
              <span className="agg-row-ring">环 {ev.ringNo}</span>
              <LevelTag level={ev.level} />
              <span className="agg-row-val">
                {ev.metricName} <b>{ev.monitorValue}</b>
                {ev.unit}
                <i className="agg-row-sep">/</i>
                {ev.thresholdValue}
                {ev.unit}
              </span>
              <span className="agg-row-id">{ev.eventId}</span>
              <StatusTag status={ev.disposalStatus} />
              <span className="agg-row-acts">
                <a
                  onClick={() => {
                    stream.confirmEvent(ev.eventId);
                    showToast("success", `事件 ${ev.eventId} 已确认`);
                  }}
                >
                  确认
                </a>
                <a onClick={() => onIgnore(ev)}>忽略</a>
              </span>
            </div>
          ))}
          <div className="agg-tip">
            <SvgIcon src="circle-alert" size="0.75rem" />
            同一测点连续触发预警，建议结合盾构推力与同步注浆量联合研判收敛趋势
          </div>
        </div>
      ) : null}
    </article>
  );
}
