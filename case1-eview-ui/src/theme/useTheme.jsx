import { useEffect } from 'react';
// 子路径默认导入（skill 导入规范——根包具名导入会被 check-imports.cjs 的 EVUI_ROOT_IMPORT 拦截）
import ConfigProvider from '@cloudsop/eview-ui/ConfigProvider';
import { useApp } from '../context.jsx';

// ThemeProvider 消费 context.jsx 的 AppProvider（isDark），
// 驱动 html .dark（自定义 token 四层）+ ConfigProvider theme（组件库内部切换，version="aui3-1"）。
// useTheme hook 保留为 useApp() 的透传代理——scaffold 的 src/shared/SvgIcon/useIcon.js 依赖它取 isDark。
// 业务组件统一用 useApp()；此 hook 仅为不改动 scaffold 文件而保留。
export function useTheme() {
    return useApp();
}

export const ThemeProvider = ({ children }) => {
    const { isDark } = useApp();

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
    }, [isDark]);

    return (
        <ConfigProvider locale="zh" version="aui3-1" theme={isDark ? 'evening' : 'lightday'}>
            {children}
        </ConfigProvider>
    );
};
