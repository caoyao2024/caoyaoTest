import { createRoot } from 'react-dom/client';
import { IntlProvider } from 'react-intl';
// TODO(eview-ui): eview-ui 全局样式 import 路径待内网确认（组件文档未记载；可能是随 JS 注入，
//   或需 import '@cloudsop/eview-ui/dist/css/eview-ui.css' / 包内 .less——vite.config.js 已配
//   less + TildeFileManager ~ 导入支持）。确认前暂不写死路径，避免瞎猜。
import './styles/base.css';
import './styles/light.css';
import './styles/theme.css';
import './styles/dark.css';
import App from './app.jsx';

const locale = 'zh';
createRoot(document.getElementById('root')).render(
    <IntlProvider locale={locale} messages={{}}>
        <App />
    </IntlProvider>
);
