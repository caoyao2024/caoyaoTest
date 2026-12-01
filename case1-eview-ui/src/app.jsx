// App entry — 盾构掘进监测事件流
// Layering convention (one folder per component, kebab-case + index.jsx/index.css):
//   Layer 1 global state  → context.jsx             (AppProvider: dark toggle, 包裹在 main.jsx)
//   Layer 2 mock data     → mock/                   (events.js / tunnel.js)
//   Layer 3 reusable      → components/{name}/      (level-tag / status-tag / section-card / metric-card / param-card)
//   Layer 4 views         → views/{name}/           (top-nav / metrics-bar / stream-control / event-stream / event-detail / disposal-panel / shield-params / disposal-history)
//   hooks/                → use-event-stream.js     (事件流状态机)
//   constants/            → stream-meta.js          (级别 / 类型 / 状态枚举)
//   utils/                → stream.js               (趋势与组合图数据等纯函数)
//   Layer 5 layout        → app.jsx                 (左右分栏骨架，Provider 在 main.jsx)
//
// Styling: custom styles in component folder's index.css; prefer tokens for visual values.

import TopNav from "./views/top-nav/index.jsx";
import MetricsBar from "./views/metrics-bar/index.jsx";
import StreamControl from "./views/stream-control/index.jsx";
import EventStream from "./views/event-stream/index.jsx";
import EventDetail from "./views/event-detail/index.jsx";
import DisposalPanel from "./views/disposal-panel/index.jsx";
import ShieldParams from "./views/shield-params/index.jsx";
import DisposalHistory from "./views/disposal-history/index.jsx";
import { useEventStream } from "./hooks/use-event-stream.js";
import "./app.css";

export default function App() {
  const stream = useEventStream();

  return (
    <div className="app-root">
      {/* ① 顶部通栏导航（吸顶） */}
      <TopNav stream={stream} />
      {/* ② 通栏指标条 */}
      <MetricsBar stream={stream} riskCount={stream.riskEvents.length} />
      {/* ③ 吸顶流控制条 */}
      <StreamControl stream={stream} />
      {/* 主体：左事件流 62% / 右上下文面板 38% */}
      <main className="main-body">
        <EventStream stream={stream} />
        <aside className="context-col">
          <EventDetail event={stream.selectedEvent} />
          <DisposalPanel stream={stream} />
          <ShieldParams />
          <DisposalHistory stream={stream} />
        </aside>
      </main>
    </div>
  );
}
