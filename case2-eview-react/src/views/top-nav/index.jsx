// ① 顶部通栏导航(吸顶):主导航 + 报表搜索 + 通知铃铛(校验失败角标) + 用户下拉
// 横向导航按 Menu 规范以原生 HTML+CSS 自写;搜索 Input 右侧放大镜;Badge 仅默认红色计数。
import { useState } from "react";
import { IconPlusIcPublicBellClock, IconPlusIcPublicBuilding, IconPlusIcCarUser, IconPlusIcIctLogOut, IconPlusIcPublicChevronDown, IconPlusIcPublicClock, IconPlusIcPublicMoon, IconPlusIcPublicSearch, IconPlusIcPublicSun } from '@hui/icon-plus';
import TextField from "@/shared/TextField";
import Badge from "@nce/eview-react/Badge";
import DropDown from "@nce/eview-react/DropDown";
import DivMessage from "@nce/eview-react/DivMessage";
import { useApp } from "../../context.jsx";
import { REPORTS, STAFF } from "../../mock/reportMeta.js";
import "./index.css";

const NAV_ITEMS = ["监管报送", "报表复核", "数据补录", "口径管理", "报表归档"];

export default function TopNav() {
  const { isDark, toggleDark, failedCount, switchViewMode, setReportKey, reviewer } = useApp();
  const [activeNav, setActiveNav] = useState("监管报送");
  const [keyword, setKeyword] = useState("");
  const [toast, setToast] = useState(null);

  const handleSearch = () => {
    const text = (keyword || "").trim();
    if (!text) return;
    const hit = REPORTS.find(
      (r) => r.name.indexOf(text) >= 0 || r.code.toUpperCase().indexOf(text.toUpperCase()) >= 0
    );
    if (!hit) {
      setToast({ type: "warn", text: "未找到匹配的报表，可尝试输入报表名称或编码（如 G01）", key: Date.now() });
      return;
    }
    if (hit.key === "CAPLIQ") {
      setToast({ type: "success", text: `已定位到「${hit.name}」`, key: Date.now() });
    } else {
      setToast({ type: "default", text: `「${hit.name}」在当前报告期尚未生成`, key: Date.now() });
    }
    setReportKey(hit.key);
  };

  const userMenuData = [
    { value: "profile", text: "个人资料", icon: <IconPlusIcCarUser iconSize="0.875rem" iconColor={['currentcolor']} /> },
    { value: "records", text: "复核操作记录", icon: <IconPlusIcPublicClock iconSize="0.875rem" iconColor={['currentcolor']} /> },
    { value: "logout", text: "退出登录", icon: <IconPlusIcIctLogOut iconSize="0.875rem" iconColor={['currentcolor']} /> },
  ];

  const handleUserMenuClick = (item) => {
    if (item.value === "logout") setToast({ type: "default", text: "退出登录（演示环境）", key: Date.now() });
    else setToast({ type: "default", text: "演示环境，暂不跳转", key: Date.now() });
  };

  return (
    <header className="top-nav">
      <div className="top-nav-brand">
        <IconPlusIcPublicBuilding iconSize="1.25rem" iconColor={['currentcolor']} className="top-nav-brand-icon" />
        <span className="top-nav-brand-name">华川银行</span>
        <span className="top-nav-brand-sub">监管报送平台</span>
      </div>

      <nav className="top-nav-items">
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            type="button"
            className={`top-nav-item ${activeNav === item ? "active" : ""}`}
            onClick={() => setActiveNav(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="top-nav-spacer" />

      <TextField
        className="top-nav-search"
        value={keyword}
        onChange={(value) => setKeyword(value)}
        onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
        placeholder="搜索报表名称或编码，回车定位"
        suffix={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} className="top-nav-search-icon" />}
      />

      <Badge content={failedCount}>
        <button
          type="button"
          className="top-nav-icon-btn"
          title={`校验清单（失败 ${failedCount} 项）`}
          onClick={() => switchViewMode("checklist")}
        >
          <IconPlusIcPublicBellClock iconSize="1rem" iconColor={['currentcolor']} />
        </button>
      </Badge>

      <button
        type="button"
        className="top-nav-icon-btn"
        title={isDark ? "切换浅色模式" : "切换深色模式"}
        onClick={toggleDark}
      >
        {isDark ? <IconPlusIcPublicSun iconSize="1rem" iconColor={['currentcolor']} /> : <IconPlusIcPublicMoon iconSize="1rem" iconColor={['currentcolor']} />}
      </button>

      <span className="top-nav-divider" />

      <DropDown data={userMenuData} trigger="hover" position="right" popupDirection="bottom" onItemClick={handleUserMenuClick}>
        <span className="top-nav-user">
          <img className="top-nav-user-avatar" src="/uploads/user.png" alt="用户头像" />
          <span className="top-nav-user-info">
            <span className="top-nav-user-name">{reviewer}</span>
            <span className="top-nav-user-duty">{STAFF.reviewers[0].duty} · 计划财务部</span>
          </span>
          <IconPlusIcPublicChevronDown iconSize="0.75rem" iconColor={['currentcolor']} className="top-nav-user-arrow" />
        </span>
      </DropDown>
      {toast ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage key={toast.key} display type={toast.type} text={toast.text} onClose={() => setToast(null)} />
        </div>
      ) : null}
    </header>
  );
}
