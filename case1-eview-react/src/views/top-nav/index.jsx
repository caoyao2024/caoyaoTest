// 区块① 顶部通栏：主导航（原生 nav）+ 事件搜索 + 线路/区间切换 + 通知铃铛 + 用户下拉
import { useState } from "react";
import { IconPlusIcCarUser, IconPlusIcIctHardIsk, IconPlusIcPublicBellClock, IconPlusIcPublicChevronDown, IconPlusIcPublicMoon, IconPlusIcPublicSearch, IconPlusIcPublicSun } from '@hui/icon-plus';
import TextField from "@/shared/TextField";
import Select from "@/shared/Select";
import DropDown from "@nce/eview-react/DropDown";
import Badge from "@nce/eview-react/Badge";
import DivMessage from "@nce/eview-react/DivMessage";
import dayjs from "dayjs";
import { useApp } from "../../context.jsx";
import { NAV_ITEMS, LINE_OPTIONS, SECTION_MAP, LEVEL_MAP, TYPE_MAP } from "../../constants/stream-meta.jsx";
import "./index.css";

const USER_MENU_ITEMS = [
  { key: "shift", label: "值守交接" },
  { key: "profile", label: "个人中心" },
  { key: "logout", label: "退出登录" },
];

export default function TopNav({ stream }) {
  const { isDark, toggleDark } = useApp();
  const [navKey, setNavKey] = useState("monitor");
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });

  const lineOptions = LINE_OPTIONS.map((o) => ({ value: o.value, text: o.label }));
  const sectionOptions = (SECTION_MAP[stream.line] || []).map((s) => ({ value: s, text: s }));
  const userMenuData = USER_MENU_ITEMS.map((item) => ({ value: item.key, text: item.label }));

  const notifData = [
    { text: `新事件通知 · ${stream.newIds.length} 条未读`, value: "header", label: true },
    ...stream.notificationList.map((ev) => ({
      value: ev.eventId,
      text: `${dayjs(ev.occurTime).format("HH:mm")} · ${LEVEL_MAP[ev.level].label} · ${ev.pointId} ${TYPE_MAP[ev.type].label} ${ev.monitorValue}${ev.unit}`,
    })),
  ];

  return (
    <header className="top-nav">
      <div className="brand">
        <IconPlusIcIctHardIsk iconSize="1.25rem" iconColor={['#0067D1']} />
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
            {item.icon}
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav-tools">
        <TextField
          style={{ width: "15rem" }}
          suffix={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} />}
          placeholder="搜索事件编号 / 测点 / 责任人"
          value={stream.filters.keyword}
          onChange={(value) => stream.updateFilter({ keyword: value })}
        />
        <Select
          size="small"
          style={{ width: "8.25rem" }}
          value={stream.line}
          options={lineOptions}
          onChange={(value) => stream.changeLine(value, (SECTION_MAP[value] || [])[0])}
        />
        <Select
          size="small"
          style={{ width: "10.5rem" }}
          value={stream.section}
          options={sectionOptions}
          onChange={(value) => stream.changeSection(value)}
        />
        <DropDown
          data={notifData}
          trigger="click"
          popupDirection="bottom"
          itemStyle={{ width: "22rem" }}
          onItemClick={(item) => {
            if (item.label || item.value === "header") return;
            stream.selectEvent(item.value);
            notify("default", `已定位到事件 ${item.value}，右侧面板已同步`);
          }}
        >
          <button type="button" className="nav-icon-btn" title="新事件通知">
            <Badge content={stream.newIds.length}>
              <IconPlusIcPublicBellClock iconSize="1.25rem" iconColor={['currentcolor']} />
            </Badge>
          </button>
        </DropDown>
        <button type="button" className="nav-icon-btn" title={isDark ? "切换浅色" : "切换深色"} onClick={toggleDark}>
          {isDark ? <IconPlusIcPublicSun iconSize="1.25rem" iconColor={['currentcolor']} /> : <IconPlusIcPublicMoon iconSize="1.25rem" iconColor={['currentcolor']} />}
        </button>
        <DropDown
          data={userMenuData}
          trigger="click"
          popupDirection="bottom"
          position="right"
          onItemClick={(item) => {
            if (item.value === "logout") notify("success", "已退出登录（演示）");
            else notify("default", `「${USER_MENU_ITEMS.find((i) => i.key === item.value).label}」为演示入口`);
          }}
        >
          <button type="button" className="user-chip">
            <IconPlusIcCarUser iconSize="1rem" iconColor={['currentcolor']} />
            <span className="user-name">陈工 · 值守</span>
            <IconPlusIcPublicChevronDown iconSize="0.875rem" iconColor={['currentcolor']} />
          </button>
        </DropDown>
      </div>
      {notice ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage
            key={notice.key}
            display
            type={notice.type}
            text={notice.text}
            onClose={() => setNotice(null)}
          />
        </div>
      ) : null}
    </header>
  );
}
