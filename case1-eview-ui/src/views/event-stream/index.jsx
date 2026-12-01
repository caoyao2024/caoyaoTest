// 区块④⑤⑩ 事件流：卡片流（最新置顶）+ 流内聚合卡 + 分页器 + 空态
import { useState } from "react";
import Button from "@cloudsop/eview-ui/Button";
import Paging from "@cloudsop/eview-ui/Paging";
import DialogPro from "@cloudsop/eview-ui/DialogPro";
import DivMessage from "@cloudsop/eview-ui/DivMessage";
import { SvgIcon } from "@/shared/SvgIcon";
import EventCard from "./event-card.jsx";
import AggregateCard from "./aggregate-card.jsx";
import "./index.css";

export default function EventStream({ stream }) {
  const { pagedItems, live, page, pageSize, streamTotal } = stream;
  const [ignoreTarget, setIgnoreTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, text) => {
    setToast({ type, text, id: Date.now() });
  };

  const doConfirm = (event) => {
    stream.confirmEvent(event.eventId);
    showToast("success", `事件 ${event.eventId} 已确认，状态标签更新为「已确认」`);
  };

  const doDispatch = (event) => {
    stream.dispatchEvent(event.eventId);
    showToast("default", `已定位事件 ${event.eventId}，请在右侧处置面板填写措施并提交`);
  };

  const doIgnore = () => {
    if (!ignoreTarget) return;
    stream.ignoreEvent(ignoreTarget.eventId);
    showToast("success", `事件 ${ignoreTarget.eventId} 已忽略，已从事件流移除`);
    setIgnoreTarget(null);
  };

  return (
    <section className="stream-col">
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
      <div className="stream-head">
        <div className="stream-title">
          <SvgIcon src="list" size="1rem" />
          事件流
        </div>
        <div className="stream-status">
          {live ? <span className="stream-live-dot" /> : null}
          <span>{live ? "实时滚动中 · 最新事件置顶" : "滚动已暂停 · 分页浏览"}</span>
          <span className="stream-total">{streamTotal} 条</span>
        </div>
      </div>

      <div className="stream-scroll">
        {pagedItems.length === 0 ? (
          <div className="stream-empty">
            {/* TODO(eview-ui): Empty 无对应，手写空状态 */}
            <SvgIcon src="inbox" size={48} />
            <p>当前筛选条件下暂无匹配事件</p>
            <Button text="清空筛选" status="primary" onClick={stream.clearFilters} />
          </div>
        ) : (
          <div className="stream-list">
            {pagedItems.map((item) =>
              item.kind === "aggregate" ? (
                <AggregateCard key={item.key} group={item.events} stream={stream} onIgnore={setIgnoreTarget} />
              ) : (
                <EventCard
                  key={item.key}
                  event={item.event}
                  stream={stream}
                  onConfirm={doConfirm}
                  onDispatch={doDispatch}
                  onIgnore={setIgnoreTarget}
                />
              )
            )}
            {!live && streamTotal > 0 ? (
              <div className="stream-pagination">
                <Paging
                  recordCount={streamTotal}
                  currentPage={page}
                  pageSize={pageSize}
                  recordCountDisp={`总记录数：${streamTotal}`}
                  onPageChange={(p) => stream.setPage(p, pageSize)}
                  onPageSizeChange={(ps) => stream.setPage(page, ps)}
                />
              </div>
            ) : null}
          </div>
        )}
      </div>

      <DialogPro
        isOpen={!!ignoreTarget}
        title="忽略事件确认"
        onClose={() => setIgnoreTarget(null)}
        size={[420, "auto"]}
      >
        <p className="stream-ignore-text">
          忽略后事件 <b>{ignoreTarget ? ignoreTarget.eventId : ""}</b> 将从事件流中移除，且不再计入指标统计。是否确认忽略？
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "16px" }}>
          <Button text="取消" onClick={() => setIgnoreTarget(null)} />
          <Button text="确认忽略" status="primary" onClick={doIgnore} />
        </div>
      </DialogPro>
    </section>
  );
}
