// App entry — ICT React page（组件示例库 · 全类型覆盖）
// Layering:
//   Layer 1 global state  → context.jsx              (AppProvider: 暗色三轨切换)
//   Layer 2 mock data     → mock/                    (device.js / chart.js)
//   Layer 3 reusable      → components/{name}/       (section-block / demo-block / icon-text-button)
//   Layer 4 views         → views/{name}/            (header-bar / hero-banner / *-section)
//   Layer 5 layout        → app.jsx                  (Provider + 根容器装配)

import ConfigProvider from "@cloudsop/eview-ui/ConfigProvider";
import { AppProvider, useApp } from "./context.jsx";
import HeaderBar from "./views/header-bar/index.jsx";
import HeroBanner from "./views/hero-banner/index.jsx";
import BasicSection from "./views/basic-section/index.jsx";
import EntrySection from "./views/entry-section/index.jsx";
import DataSection from "./views/data-section/index.jsx";
import FeedbackSection from "./views/feedback-section/index.jsx";
import NavSection from "./views/nav-section/index.jsx";
import ChartSection from "./views/chart-section/index.jsx";
import "./app.css";
import "./styles/demo.css";

const ANCHOR_ITEMS = [
  { key: "sec-basic", href: "#sec-basic", title: "基础组件" },
  { key: "sec-entry", href: "#sec-entry", title: "数据录入" },
  { key: "sec-data", href: "#sec-data", title: "数据展示" },
  { key: "sec-feedback", href: "#sec-feedback", title: "操作反馈" },
  { key: "sec-nav", href: "#sec-nav", title: "导航组件" },
  { key: "sec-chart", href: "#sec-chart", title: "数据图表" },
];

// TODO(eview-ui): antd Anchor 无对应（eview-ui 无 Anchor），手写吸顶锚点导航
function AppAnchor({ items }) {
  return (
    <nav className="aside-anchor">
      {items.map((it) => (
        <a key={it.key} href={it.href} className="aside-anchor-link">
          {it.title}
        </a>
      ))}
    </nav>
  );
}

function ThemedApp() {
  const { isDark } = useApp();
  return (
    <ConfigProvider
      locale="zh"
      version="aui3"
      listenTheme
      theme={isDark ? "evening" : "lightday"}
    >
      <div className="app-root">
        <HeaderBar />
        <main className="page-shell">
          <HeroBanner />
          <div className="page-body">
            <aside className="page-aside">
              <div className="aside-card">
                <p className="aside-title">组件目录</p>
                <AppAnchor items={ANCHOR_ITEMS} />
              </div>
            </aside>
            <div className="page-main">
              <BasicSection />
              <EntrySection />
              <DataSection />
              <FeedbackSection />
              <NavSection />
              <ChartSection />
              <footer className="page-footer">
                <span>ICT Coder · 组件示例库 — 覆盖 6 大组件族、50+ 类型示例</span>
                <span>eview-ui · React 18 · icon-plus · HUICharts</span>
              </footer>
            </div>
          </div>
        </main>
      </div>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ThemedApp />
    </AppProvider>
  );
}
