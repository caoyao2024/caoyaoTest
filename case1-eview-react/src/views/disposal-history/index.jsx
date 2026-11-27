// 区块⑨ 处置历史：时间线（选中事件的历史 / 未选中时全区间 8 节点，按时间倒序）
import Timeline from "@/shared/Timeline";
import { IconPlusIcPublicClipboard } from '@hui/icon-plus';
import SectionCard from "../../components/section-card/index.jsx";
import { DEFAULT_HISTORY, buildHistory } from "../../mock/events.js";
import "./index.css";

export default function DisposalHistory({ stream }) {
  const event = stream.selectedEvent;
  const nodes = event ? buildHistory(event) : DEFAULT_HISTORY;

  const timelineItems = nodes.map((node, index) => ({
    label: <span className="dh-time">{node.time}</span>,
    color: index === 0 ? "blue" : "gray",
    children: (
      <div className="dh-node">
        <div className="dh-node-title">{node.title}</div>
        <div className="dh-node-desc">{node.desc}</div>
      </div>
    ),
  }));

  return (
    <SectionCard
      title="处置历史"
      icon={<IconPlusIcPublicClipboard iconSize="1rem" iconColor={['currentcolor']} />}
      className="disposal-history"
      extra={
        event ? (
          <span className="dh-extra">
            {event.eventId} · {nodes.length} 条记录
          </span>
        ) : (
          <span className="dh-extra">全区间 · 近 8 条</span>
        )
      }
    >
      {nodes.length === 0 ? (
        <div className="panel-hint">
          <IconPlusIcPublicClipboard iconSize="1.5rem" iconColor={['currentcolor']} />
          <p>暂无处置记录</p>
          <span>当前事件尚无处置流转记录，确认或提交处置后将在此同步生成。</span>
        </div>
      ) : (
        <Timeline mode="left" className="dh-timeline" items={timelineItems} />
      )}
    </SectionCard>
  );
}
