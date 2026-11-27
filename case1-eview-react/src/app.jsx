import { useEffect } from "react";
import { AppProvider, useApp } from "./context.jsx";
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
  const { isDark } = useApp();

  useEffect(() => {
    document.body.classList.toggle("aui3_1_dark", isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <AppProvider>
      <div className="app-root">
        <TopNav stream={stream} />
        <MetricsBar stream={stream} riskCount={stream.riskEvents.length} />
        <StreamControl stream={stream} />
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
    </AppProvider>
  );
}
