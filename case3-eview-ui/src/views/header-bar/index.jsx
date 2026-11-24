import { SvgIcon } from "@/components/svg-icon";
import { useApp } from "../../context.jsx";
import "./index.css";

const NAV_LINKS = [
  { href: "#sec-basic", label: "基础" },
  { href: "#sec-entry", label: "数据录入" },
  { href: "#sec-data", label: "数据展示" },
  { href: "#sec-feedback", label: "反馈" },
  { href: "#sec-nav", label: "导航" },
  { href: "#sec-chart", label: "图表" },
];

export default function HeaderBar() {
  const { isDark, toggleDark } = useApp();
  return (
    <header className="top-header">
      <div className="top-header-inner">
        <div className="brand">
          <SvgIcon src="component" size="1.25rem" />
          <span className="brand-name">组件示例库</span>
          <span className="brand-sub">Component Gallery</span>
        </div>
        <nav className="top-nav">
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="nav-link" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleDark}
          title={isDark ? "切换到浅色模式" : "切换到深色模式"}
        >
          <SvgIcon src={isDark ? "sun" : "moon"} size="1rem" />
        </button>
      </div>
    </header>
  );
}
