import { Icon } from "../../../public/shared/icon.jsx";
import { useApp } from "../../context.jsx";
import "./index.css";

// Layer 4 — 页头：标题 + 暗色切换（图标本身就是一次"可点击图标"演示）
export default function PageHeader() {
  const { isDark, toggleDark, notify } = useApp();
  return (
    <header className="page-header">
      <div className="page-header__brand">
        <Icon src="./public/uploads/icons/layout-dashboard.svg" size="1.5rem" />
        <div className="page-header__titles">
          <h1 className="page-header__title">图标用法指南</h1>
          <p className="page-header__sub">Icon 组件在各组件场景中的用法与用途</p>
        </div>
      </div>
      <div className="page-header__tools">
        <Icon
          src="./public/uploads/icons/bell.svg"
          size="1.25rem"
          title="通知"
          onClick={() => notify("暂无新通知")}
        />
        <Icon
          src={isDark ? "./public/uploads/icons/sun.svg" : "./public/uploads/icons/moon.svg"}
          size="1.25rem"
          title={isDark ? "切换到浅色" : "切换到深色"}
          onClick={toggleDark}
        />
      </div>
    </header>
  );
}
