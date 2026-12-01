import { createRoot } from 'react-dom/client';
import { IntlProvider } from 'react-intl';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import '@cloudsop/eview-ui/style/aui3.1.less';
import './styles/base.css';
import './styles/light.css';
import './styles/theme.css';
import './styles/dark.css';
import App from './app.jsx';
import { AppProvider } from './context.jsx';
import { ThemeProvider } from './theme/useTheme';

// dayjs 中文 locale（源项目 antd-zh.js 原注册 dayjs zh-cn，antd locale 删除后在此独立注册）
dayjs.locale('zh-cn');

// IntlProvider 保留（react-intl 公网包，业务 i18n 用）；
// eview-ui 组件文案不走 react-intl，走 ThemeProvider 内的 <ConfigProvider locale="zh">。
// Provider 层级：IntlProvider > AppProvider > ThemeProvider > App
//   AppProvider（context.jsx）提供 isDark/toggleDark 全局状态；
//   ThemeProvider（useTheme.jsx）消费 isDark 驱动 html.dark + ConfigProvider theme。
const locale = 'zh';
createRoot(document.getElementById('root')).render(
    <IntlProvider locale={locale} messages={{}}>
        <AppProvider>
            <ThemeProvider>
                <App />
            </ThemeProvider>
        </AppProvider>
    </IntlProvider>
);
