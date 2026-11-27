// 区块④⑤⑩ 事件流：卡片流（最新置顶）+ 流内聚合卡 + 分页器 + 空态
import { useState } from "react";
import Empty from "@nce/eview-react/Empty";
import Paging from "@nce/eview-react/Paging";
import Dialog from "@nce/eview-react/Dialog";
import Button from "@nce/eview-react/Button";
import DivMessage from "@nce/eview-react/DivMessage";
import { IconPlusIcPublicListBullet } from '@hui/icon-plus';
import EventCard from "./event-card.jsx";
import AggregateCard from "./aggregate-card.jsx";
import "./index.css";

export default function EventStream({ stream }) {
  const { pagedItems, live, page, pageSize, streamTotal } = stream;
  const [ignoreTarget, setIgnoreTarget] = useState(null);
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });

  const doConfirm = (event) => {
    stream.confirmEvent(event.eventId);
    notify("success", `事件 ${event.eventId} 已确认，状态标签更新为「已确认」`);
  };

  const doDispatch = (event) => {
    stream.dispatchEvent(event.eventId);
    notify("default", `已定位事件 ${event.eventId}，请在右侧处置面板填写措施并提交`);
  };

  const doIgnore = () => {
    if (!ignoreTarget) return;
    stream.ignoreEvent(ignoreTarget.eventId);
    notify("success", `事件 ${ignoreTarget.eventId} 已忽略，已从事件流移除`);
    setIgnoreTarget(null);
  };

  return (
    <section className="stream-col">
      <div className="stream-head">
        <div className="stream-title">
          <IconPlusIcPublicListBullet iconSize="1rem" iconColor={['currentcolor']} />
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
            <Empty type="success" imgSrc="/uploads/empty.svg" description="当前筛选条件下暂无匹配事件">
              <Button status="primary" text="清空筛选" onClick={stream.clearFilters} />
            </Empty>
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
                  pageSize={pageSize}
                  currentPage={page}
                  pageSizeOptions={[10, 20, 50]}
                  enableGoInput
                  recordCountDisp={`总记录数：${streamTotal}`}
                  onPageChange={(currentPage) => stream.setPage(currentPage)}
                  onPageSizeChange={(size) => stream.setPage(1, size)}
                />
              </div>
            ) : null}
          </div>
        )}
      </div>

      <Dialog
        isOpen={!!ignoreTarget}
        title="忽略事件确认"
        onClose={() => setIgnoreTarget(null)}
        buttons={[
          { text: "取消", onClick: () => setIgnoreTarget(null) },
          { text: "确认忽略", status: "primary", onClick: doIgnore },
        ]}
      >
        <p className="stream-ignore-text">
          忽略后事件 <b>{ignoreTarget ? ignoreTarget.eventId : ""}</b> 将从事件流中移除，且不再计入指标统计。是否确认忽略？
        </p>
      </Dialog>
      {notice ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage
            key={notice.key}
            display
            type={notice.type}
            text={notice.text}
            onClose={() => setNotice(null)}
          />
        </div>
      ) : null}
    </section>
  );
}
