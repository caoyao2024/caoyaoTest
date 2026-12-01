// 区块⑨ 处置历史：时间线（选中事件的历史 / 未选中时全区间 8 节点，按时间倒序）
import TimeLine from "@cloudsop/eview-ui/TimeLine";
import { SvgIcon } from "@/shared/SvgIcon";
import SectionCard from "../../components/section-card/index.jsx";
import { DEFAULT_HISTORY, buildHistory } from "../../mock/events.js";
import "./index.css";

export default function DisposalHistory({ stream }) {
  const event = stream.selectedEvent;
  const nodes = event ? buildHistory(event) : DEFAULT_HISTORY;

  const timelineData = nodes.map((node, index) => ({
    date: node.time,
    iconType: index === 0 ? "success" : "default",
    content: { title: node.title, desc: node.desc },
  }));

  const renderTimeline = (obj) => (
    <div className="dh-node">
      <div className="dh-node-title">{obj.title}</div>
      <div className="dh-node-desc">{obj.desc}</div>
    </div>
  );

  return (
    <SectionCard
      title="处置历史"
      icon="clipboard-check"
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
          <SvgIcon src="clipboard-check" size="1.5rem" />
          <p>暂无处置记录</p>
          <span>当前事件尚无处置流转记录，确认或提交处置后将在此同步生成。</span>
        </div>
      ) : (
        <TimeLine className="dh-timeline" dateClassName="dh-time" data={timelineData} render={renderTimeline} />
      )}
    </SectionCard>
  );
}
