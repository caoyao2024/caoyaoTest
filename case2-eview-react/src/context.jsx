import { useState, useEffect, useMemo, createContext, useContext } from "react";
import { buildDataset } from "./mock/dataset.jsx";
import { INITIAL_REVIEW_COMMENT } from "./mock/notes.js";

// Layer 1: 全局状态 — 主题模式 + 报表复核业务状态
// 换肤单轨驱动:isDark 只切换 <html> 的 .dark class;
// 普通 H5 元素(token 四层)与 antd 组件(ant.css 换肤层)同源跟随,无需 React 参与换肤。
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // ---- 报表业务状态 ----
  const [periodCode, setPeriodCode] = useState("2026Q3");        // 报告期(按季度)
  const [reportKey, setReportKey] = useState("CAPLIQ");          // 报表切换
  const [currentPage, setCurrentPage] = useState(1);             // 报表页码 1-5
  const [viewMode, setViewMode] = useState("report");            // 视图:报表页 | 校验清单
  const [drawerOpen, setDrawerOpen] = useState(false);           // 校验清单抽屉
  const [agreeSubmit, setAgreeSubmit] = useState(false);         // 同意报送开关
  const [submitted, setSubmitted] = useState(false);             // 锁定并报送完成
  const [revalidated, setRevalidated] = useState(false);         // 重新校验完成
  const [tipBar, setTipBar] = useState(null);                    // 结果提示条 {type,title,description}
  const [locateTarget, setLocateTarget] = useState(null);        // 定位高亮 {page,rowId,ruleId}
  const [reviewer, setReviewer] = useState("王建国");             // 复核人
  const [reviewComment, setReviewComment] = useState(INITIAL_REVIEW_COMMENT); // 复核意见(第 5 页)

  // 报告期/报表切换后页卡内容整体切换(无数据 → null → 空态)
  const dataset = useMemo(
    () => buildDataset(periodCode, reportKey, revalidated),
    [periodCode, reportKey, revalidated]
  );

  // 通知铃铛角标:校验失败数
  const failedCount = useMemo(
    () => (dataset ? dataset.validation.rules.filter((r) => r.result === "fail").length : 0),
    [dataset]
  );

  // 视图切换(报表页/校验清单)与抽屉开合同步
  const switchViewMode = (mode) => {
    setViewMode(mode);
    setDrawerOpen(mode === "checklist");
  };

  // 校验清单「定位」:切到对应报表页并高亮行
  const locateRule = (rule) => {
    if (!rule.locatePage) return;
    setLocateTarget({ page: rule.locatePage, rowId: rule.locateRow, ruleId: rule.ruleId });
    setViewMode("report");
    setDrawerOpen(false);
    setCurrentPage(rule.locatePage);
  };

  const value = {
    isDark,
    toggleDark: () => setIsDark((d) => !d),
    // 报表状态
    periodCode,
    setPeriodCode,
    reportKey,
    setReportKey,
    currentPage,
    setCurrentPage,
    viewMode,
    switchViewMode,
    drawerOpen,
    setDrawerOpen,
    // 复核与报送
    agreeSubmit,
    setAgreeSubmit,
    submitted,
    setSubmitted,
    reviewer,
    setReviewer,
    reviewComment,
    setReviewComment,
    // 校验
    revalidated,
    setRevalidated,
    tipBar,
    setTipBar,
    locateTarget,
    setLocateTarget,
    locateRule,
    // 数据
    dataset,
    failedCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
