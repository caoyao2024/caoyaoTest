import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";

// Layer 1: 全局状态 — 主题模式 + 轻量提示（声明式 state 驱动，替代命令式 message API）
// 换肤单轨驱动:isDark 只切换 <html> 的 .dark class;
// 普通 H5 元素(token 四层)与 antd 组件(ant.css 换肤层)同源跟随,无需 React 参与换肤。
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // 声明式轻量提示：notify(text) 写入 state，2s 后自动清除
  const notify = useCallback((text) => {
    setToast({ id: Date.now(), text });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 2000);
  }, []);

  const value = {
    isDark,
    toggleDark: () => setIsDark((d) => !d),
    toast,
    notify,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
