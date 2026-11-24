import { useState, useEffect, createContext, useContext } from "react";

// Layer 1: 全局状态 — 主题模式与业务状态
// eview-ui 暗色三轨（缺任一轨切换不完整）：
//   ① html 轨：documentElement 切 .dark（自定义 token 四层跟随）
//   ② body 属性轨：data-theme=default/dark（eview-ui 主题标识）
//   ③ body class 轨：eviewui_aui3_1_default(白天) / eviewui_aui3_1_evening(黑夜) 互换
//      （白天也必须挂 default 类，不是仅移除 evening）
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.body.setAttribute("data-theme", isDark ? "dark" : "default");
    document.body.classList.toggle("eviewui_aui3_1_evening", isDark);
    document.body.classList.toggle("eviewui_aui3_1_default", !isDark);
  }, [isDark]);

  const value = {
    isDark,
    toggleDark: () => setIsDark((d) => !d),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
