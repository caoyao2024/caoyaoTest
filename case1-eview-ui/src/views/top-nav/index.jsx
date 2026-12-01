// 区块① 顶部通栏：主导航（原生 nav）+ 事件搜索 + 线路/区间切换 + 通知铃铛 + 用户下拉
import { useState } from "react";
import dayjs from "dayjs";
import TextField from "@cloudsop/eview-ui/TextField";
import SelectPro from "@cloudsop/eview-ui/SelectPro";
import Dropdown from "@cloudsop/eview-ui/Dropdown";
import Menu from "@cloudsop/eview-ui/Menu";
import DivMessage from "@cloudsop/eview-ui/DivMessage";
import { SvgIcon } from "@/shared/SvgIcon";
import { useApp } from "../../context.jsx";
import { NAV_ITEMS, LINE_OPTIONS, SECTION_MAP, LEVEL_MAP, TYPE_MAP } from "../../constants/stream-meta.js";
import "./index.css";

const USER_MENU_ITEMS = [
  { key: "shift", label: "值守交接" },
  { key: "profile", label: "个人中心" },
  { key: "logout", label: "退出登录" },
];

export default function TopNav({ stream }) {
  const { isDark, toggleDark } = useApp();
  const [navKey, setNavKey] = useState("monitor");
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (type, text) => {
    setToast({ type, text, id: Date.now() });
  };

  const sectionOptions = (SECTION_MAP[stream.line] || []).map((s) => ({ value: s, text: s }));

  const notifMenuItems = stream.notificationList.map((ev) => ({
    key: ev.eventId,
    label: `${dayjs(ev.occurTime).format("HH:mm")} · ${LEVEL_MAP[ev.level].label} · ${ev.pointId} ${TYPE_MAP[ev.type].label} ${ev.monitorValue}${ev.unit}`,
  }));

  return (
    <header className="top-nav">
      {toast ? (
        <DivMessage
          key={toast.id}
          display
          type={toast.type}
          text={toast.text}
          disposeTimeOut={3000}
          onClose={() => setToast(null)}
        />
      ) : null}
      <div className="brand">
        <SvgIcon src="hard-hat" size="1.25rem" color="#0067D1" />
        <span className="brand-name">盾构智慧监测平台</span>
        <span className="brand-sub">监测事件流</span>
      </div>

      <nav className="main-nav">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.key}
            className={`nav-item${navKey === item.key ? " is-active" : ""}`}
            onClick={() => setNavKey(item.key)}
          >
            <SvgIcon src={item.icon} size="0.875rem" />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav-tools">
        <TextField
          style={{ width: "15rem" }}
          placeholder="搜索事件编号 / 测点 / 责任人"
          value={stream.filters.keyword}
          onChange={(value) => stream.updateFilter({ keyword: value })}
        />
        <SelectPro
          style={{ width: "8.25rem" }}
          value={stream.line}
          options={LINE_OPTIONS}
          onChange={(value) => stream.changeLine(value, (SECTION_MAP[value] || [])[0])}
        />
        <SelectPro
          style={{ width: "10.5rem" }}
          value={stream.section}
          options={sectionOptions}
          onChange={(value) => stream.changeSection(value)}
        />
        <Dropdown
          trigger={["click"]}
          visible={notifOpen}
          onVisibleChange={setNotifOpen}
          overlay={
            <div className="notif-panel">
              <div className="notif-head">
                <span>新事件通知</span>
                <span className="notif-head-count">{stream.newIds.length} 条未读</span>
              </div>
              <Menu
                className="notif-menu"
                onClick={(event) => {
                  stream.selectEvent(event.key);
                  setNotifOpen(false);
                  showToast("default", `已定位到事件 ${event.key}，右侧面板已同步`);
                }}
              >
                {notifMenuItems.map((item) => (
                  <Menu.Item key={item.key}>{item.label}</Menu.Item>
                ))}
              </Menu>
              <a className="notif-foot" onClick={() => setNotifOpen(false)}>
                收起通知
              </a>
            </div>
          }
        >
          <button type="button" className="nav-icon-btn" title="新事件通知">
            {/* TODO(eview-ui): Badge 无对应，手写徽标 */}
            <span style={{ position: "relative", display: "inline-flex" }}>
              <SvgIcon src="bell" size="1.25rem" />
              {stream.newIds.length > 0 ? (
                <sup style={{
                  position: "absolute", top: "-4px", right: "-8px",
                  minWidth: "16px", height: "16px", padding: "0 4px",
                  borderRadius: "8px", background: "var(--error, #d93026)",
                  color: "#fff", fontSize: "11px", lineHeight: "16px",
                  textAlign: "center", boxSizing: "border-box",
                }}>{stream.newIds.length}</sup>
              ) : null}
            </span>
          </button>
        </Dropdown>
        <button type="button" className="nav-icon-btn" title={isDark ? "切换浅色" : "切换深色"} onClick={toggleDark}>
          <SvgIcon src={isDark ? "sun" : "moon"} size="1.25rem" />
        </button>
        <Dropdown
          trigger={["click"]}
          overlay={
            <Menu
              onClick={(event) => {
                if (event.key === "logout") showToast("success", "已退出登录（演示）");
                else {
                  const item = USER_MENU_ITEMS.find((i) => i.key === event.key);
                  showToast("default", `「${item.label}」为演示入口`);
                }
              }}
            >
              {USER_MENU_ITEMS.map((item) => (
                <Menu.Item key={item.key}>{item.label}</Menu.Item>
              ))}
            </Menu>
          }
        >
          <button type="button" className="user-chip">
            <SvgIcon src="user" size="1rem" />
            <span className="user-name">陈工 · 值守</span>
            <SvgIcon src="chevron-down" size="0.875rem" />
          </button>
        </Dropdown>
      </div>
    </header>
  );
}
