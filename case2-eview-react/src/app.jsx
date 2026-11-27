// App entry — 监管报表复核与报送页(计划财务部 · 资本与流动性专项)
// Layer 5 布局骨架:TopNav(吸顶导航) + SubmitToolbar(通栏工具条) + ReportStage(单张页卡) + ChecklistDrawer
import { useEffect } from "react";
import "./utils/dayjsQuarter.js";
import { AppProvider, useApp } from "./context.jsx";
import TopNav from "./views/top-nav/index.jsx";
import SubmitToolbar from "./views/submit-toolbar/index.jsx";
import ReportStage from "./views/report-stage/index.jsx";
import ChecklistDrawer from "./views/checklist-drawer/index.jsx";
import "./styles/report-common.css";
import "../app.css";

export default function App() {
  return (
    <AppProvider>
      <AppRoot />
    </AppProvider>
  );
}

function AppRoot() {
  const { isDark } = useApp();
  useEffect(() => {
    document.body.classList.toggle("aui3_1_dark", isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  return (
    <div className="app-root">
      {/* ① 顶部通栏导航(吸顶) */}
      <TopNav />
      {/* ② 报送工具条(通栏,含翻页控制,固定可见) */}
      <SubmitToolbar />
      {/* 主体:居中单张报表页卡,一次只显示一页 */}
      <ReportStage />
      {/* ⑩ 校验清单抽屉 */}
      <ChecklistDrawer />
    </div>
  );
}
