import { useState } from "react";
import { IconPlusBell, IconPlusCalendar, IconPlusCamera, IconPlusChart, IconPlusCloud, IconPlusDatabase, IconPlusDownload, IconPlusHome, IconPlusLock, IconPlusMail, IconPlusPhone, IconPlusSearch, IconPlusSettingNetwork, IconPlusShield, IconPlusUpload, IconPlusUser } from '@hui/icon-plus';
import TextField from "@/shared/TextField";
import SelectCard from "@nce/eview-react/SelectCard";
import TipBox from "@nce/eview-react/TipBox";
import Icon from "@/shared/Icon";
import { useApp } from "../../context.jsx";
import {
  iconSizes,
  functionalColors,
  menuItems,
  actionButtons,
  deviceStatusList,
  iconPlusIcons,
  iconPlusVariants,
  iconPlusColors,
} from "../../mock/icons.js";
import "./index.css";

// ── 条件渲染：根据 status 返回不同图标（演示从数据条件引用图标）──
function getStatusIcon(status) {
  const map = {
    online: { icon: "circle-check", color: "var(--success)", label: "在线" },
    offline: { icon: "circle-x", color: "var(--on-surface-variant)", label: "离线" },
    warning: { icon: "triangle-alert", color: "var(--warning)", label: "告警" },
    error: { icon: "circle-alert", color: "var(--error)", label: "故障" },
    maintenance: { icon: "wrench", color: "var(--info)", label: "维护" },
  };
  return map[status] || map.offline;
}

const iconPlusMap = {
  "setting-network": IconPlusSettingNetwork,
  "user": IconPlusUser,
  "home": IconPlusHome,
  "search": IconPlusSearch,
  "bell": IconPlusBell,
  "mail": IconPlusMail,
  "phone": IconPlusPhone,
  "calendar": IconPlusCalendar,
  "camera": IconPlusCamera,
  "download": IconPlusDownload,
  "upload": IconPlusUpload,
  "lock": IconPlusLock,
  "cloud": IconPlusCloud,
  "database": IconPlusDatabase,
  "shield": IconPlusShield,
  "chart": IconPlusChart,
};

export default function IconGallery() {
  const { isDark, toggleDark } = useApp();
  const [iconSize, setIconSize] = useState("1.5rem");
  const [iconPlusVariant, setIconPlusVariant] = useState("lined");
  const [activeMenu, setActiveMenu] = useState("home");
  const [clickedIcon, setClickedIcon] = useState("");

  return (
    <div className="icon-gallery-page">
      {/* ══════════════ Header ══════════════ */}
      <header className="ig-header">
        <div className="ig-header-left">
          <Icon src="/uploads/icons/layout-dashboard.svg" size="1.5rem" />
          <h1 className="ig-title">图标用法测试集</h1>
        </div>
        <button className="ig-theme-toggle" onClick={toggleDark} title="切换深色模式">
          <Icon
            src={isDark ? "/uploads/icons/sun.svg" : "/uploads/icons/moon.svg"}
            size="1.25rem"
          />
          <span>{isDark ? "浅色" : "深色"}</span>
        </button>
      </header>

      {/* ══════════════ 用法1: 静态直接引用 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 1</span>
          <h2 className="ig-section-title">静态直接引用</h2>
          <span className="ig-section-desc">在 JSX 中直接写死 src 路径，最基础的用法</span>
        </div>
        <div className="ig-static-row">
          <div className="ig-static-item">
            <Icon src="/uploads/icons/house.svg" size="1.5rem" />
            <span>house</span>
          </div>
          <div className="ig-static-item">
            <Icon src="/uploads/icons/settings.svg" size="1.5rem" />
            <span>settings</span>
          </div>
          <div className="ig-static-item">
            <Icon src="/uploads/icons/bell.svg" size="1.5rem" />
            <span>bell</span>
          </div>
          <div className="ig-static-item">
            <Icon src="/uploads/icons/star.svg" size="1.5rem" />
            <span>star</span>
          </div>
          <div className="ig-static-item">
            <Icon src="/uploads/icons/heart.svg" size="1.5rem" />
            <span>heart</span>
          </div>
          <div className="ig-static-item">
            <Icon src="/uploads/icons/zap.svg" size="1.5rem" />
            <span>zap</span>
          </div>
        </div>
      </section>

      {/* ══════════════ 用法2: 从数据对象引用（数据驱动菜单）══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 2</span>
          <h2 className="ig-section-title">从数据对象引用</h2>
          <span className="ig-section-desc">menuItems 数据含 icon 字段，渲染时从 item.icon 取值</span>
        </div>
        <p className="ig-code-hint">{'menuItems.map(item => <Icon src={`.../${item.icon}.svg`} />)'}</p>
        <nav className="ig-menu-demo">
          {menuItems.map((item) => (
            <button
              key={item.key}
              className={`ig-menu-item ${activeMenu === item.key ? "active" : ""}`}
              onClick={() => setActiveMenu(item.key)}
            >
              <Icon src={`/uploads/icons/${item.icon}.svg`} size="1rem" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </section>

      {/* ══════════════ 用法3: 循环 map 渲染按钮列表 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 3</span>
          <h2 className="ig-section-title">循环 map 渲染按钮</h2>
          <span className="ig-section-desc">actionButtons 数组 map 渲染，type 字段驱动样式</span>
        </div>
        <p className="ig-code-hint">{'actionButtons.map(btn => <button class={btn.type}>...'}</p>
        <div className="ig-btn-row">
          {actionButtons.map((btn) => (
            <button
              key={btn.label}
              className={`ig-demo-btn ig-demo-btn-${btn.type}`}
              onClick={() => setClickedIcon(btn.label)}
            >
              <Icon src={`/uploads/icons/${btn.icon}.svg`} size="0.875rem" />
              {btn.label}
            </button>
          ))}
        </div>
        {clickedIcon && (
          <p className="ig-click-feedback">
            <Icon src="/uploads/icons/mouse.svg" size="0.875rem" />
            点击了「{clickedIcon}」
          </p>
        )}
      </section>

      {/* ══════════════ 用法4: 条件渲染（三元/映射表）══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 4</span>
          <h2 className="ig-section-title">条件渲染</h2>
          <span className="ig-section-desc">根据 status 字段从映射表取不同图标，颜色同步切换</span>
        </div>
        <p className="ig-code-hint">{'getStatusIcon(item.status) → { icon, color, label }'}</p>
        <div className="ig-device-list">
          {deviceStatusList.map((dev) => {
            const si = getStatusIcon(dev.status);
            return (
              <div className="ig-device-item" key={dev.name}>
                <span className="ig-device-icon" style={{ color: si.color }}>
                  <Icon src={`/uploads/icons/${si.icon}.svg`} size="1rem" />
                </span>
                <span className="ig-device-name">{dev.name}</span>
                <span className="ig-device-ip">{dev.ip}</span>
                <span className="ig-device-status" style={{ color: si.color }}>{si.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ══════════════ 用法5: 与 eview 组件搭配 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 5</span>
          <h2 className="ig-section-title">与 eview 组件搭配</h2>
          <span className="ig-section-desc">Icon 作为 eview 组件的 suffix prop 传入</span>
        </div>
        <div className="ig-antd-row">
          <div className="ig-demo-input-wrap">
            <Icon src="/uploads/icons/user.svg" size="0.875rem" />
            <input className="ig-demo-input" placeholder="账号" />
          </div>
          <div className="ig-demo-input-wrap">
            <Icon src="/uploads/icons/lock.svg" size="0.875rem" />
            <input className="ig-demo-input" placeholder="密码" type="password" />
          </div>
          <TextField
            placeholder="搜索图标…"
            suffix={<Icon src="/uploads/icons/search.svg" size="0.875rem" />}
            style={{ width: 200 }}
          />
        </div>
      </section>

      {/* ══════════════ 用法6: 点击交互 + TipBox ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 6</span>
          <h2 className="ig-section-title">点击交互 + TipBox</h2>
          <span className="ig-section-desc">Icon 设置 onClick 和 title，自动带 cursor: pointer</span>
        </div>
        <div className="ig-interactive-row">
          <TipBox type="simple" content="刷新数据" direction="top">
            <Icon
              src="/uploads/icons/refresh-cw.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("刷新")}
            />
          </TipBox>
          <TipBox type="simple" content="新增" direction="top">
            <Icon
              src="/uploads/icons/plus.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("新增")}
            />
          </TipBox>
          <TipBox type="simple" content="下载" direction="top">
            <Icon
              src="/uploads/icons/download.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("下载")}
            />
          </TipBox>
          <TipBox type="simple" content="设置" direction="top">
            <Icon
              src="/uploads/icons/settings.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("设置")}
            />
          </TipBox>
          <TipBox type="simple" content="删除" direction="top">
            <Icon
              src="/uploads/icons/trash-2.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("删除")}
            />
          </TipBox>
        </div>
      </section>

      {/* ══════════════ 用法7: 尺寸参考 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 7</span>
          <h2 className="ig-section-title">尺寸参考</h2>
          <span className="ig-section-desc">size 使用 rem 字符串，随视口等比缩放</span>
        </div>
        <div className="ig-size-row">
          {iconSizes.map((s) => (
            <div className="ig-size-item" key={s.value}>
              <Icon src="/uploads/icons/star.svg" size={s.value} />
              <span className="ig-size-label">{s.label} / {s.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ 用法8: 语义色彩继承 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 8</span>
          <h2 className="ig-section-title">语义色彩继承</h2>
          <span className="ig-section-desc">SVG mask 渲染，颜色从父元素 currentColor 继承，暗色模式自动跟随</span>
        </div>
        <div className="ig-color-row">
          {functionalColors.map((c) => (
            <div className="ig-color-item" key={c.label}>
              <div className="ig-color-icon" style={{ color: c.token }}>
                <Icon src="/uploads/icons/bell.svg" size="1.5rem" />
              </div>
              <span className="ig-color-label">{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════ */}
      {/* ══════════════ IconPlus 在线图标 ══════════════ */}
      {/* ════════════════════════════════════════════════ */}

      <div className="ig-divider">
        <span>IconPlus 在线图标（华为 icon+ 图标库）</span>
      </div>

      {/* ══════════════ 用法P1: IconPlus 静态直接引用 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge ig-badge-plus">P1</span>
          <h2 className="ig-section-title">IconPlus 静态引用</h2>
          <span className="ig-section-desc">直接写死 name，运行时在线 fetch SVG</span>
        </div>
        <div className="ig-static-row">
          <div className="ig-static-item">
            <IconPlusUser iconSize="1.5rem" iconColor={['currentcolor']} />
            <span>user</span>
          </div>
          <div className="ig-static-item">
            <IconPlusSettingNetwork iconSize="1.5rem" iconColor={['currentcolor']} />
            <span>setting-network</span>
          </div>
          <div className="ig-static-item">
            <IconPlusHome iconSize="1.5rem" iconColor={['currentcolor']} />
            <span>home</span>
          </div>
          <div className="ig-static-item">
            <IconPlusShield iconSize="1.5rem" iconColor={['currentcolor']} />
            <span>shield</span>
          </div>
        </div>
      </section>

      {/* ══════════════ 用法P2: IconPlus 循环 map + variant 切换 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge ig-badge-plus">P2</span>
          <h2 className="ig-section-title">IconPlus 循环 map + variant 切换</h2>
          <span className="ig-section-desc">iconPlusIcons 数组 map 渲染，SelectCard 切换 variant</span>
        </div>
        <div className="ig-iconplus-variant-bar">
          <SelectCard
            data={iconPlusVariants.map((v) => ({ text: v.label, value: v.variant }))}
            value={iconPlusVariant}
            onChange={setIconPlusVariant}
          />
        </div>
        <div className="ig-grid">
          {iconPlusIcons.map((item) => {
            const IconComp = iconPlusMap[item.name];
            return (
              <TipBox type="simple" content={`icon+: ${item.name}`} key={item.name} direction="top">
                <div className="ig-icon-card">
                  <div className="ig-icon-display">
                    {IconComp && <IconComp iconSize={iconSize} type={iconPlusVariant} iconColor={['currentcolor']} />}
                  </div>
                  <span className="ig-icon-name">{item.label}</span>
                  <span className="ig-icon-subname">{item.name}</span>
                </div>
              </TipBox>
            );
          })}
        </div>
      </section>

      {/* ══════════════ 用法P3: IconPlus 显式 color ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge ig-badge-plus">P3</span>
          <h2 className="ig-section-title">IconPlus 显式 color</h2>
          <span className="ig-section-desc">传 color prop（6 位 hex），不传时从父元素继承</span>
        </div>
        <div className="ig-color-row">
          {iconPlusColors.map((c) => (
            <div className="ig-color-item" key={c.color}>
              <div className="ig-color-icon">
                <IconPlusBell iconSize="1.5rem" iconColor={c.color} />
              </div>
              <span className="ig-color-label">{c.label}</span>
              <span className="ig-color-hex">{c.color}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ 用法P4: IconPlus 与按钮搭配 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge ig-badge-plus">P4</span>
          <h2 className="ig-section-title">IconPlus 与按钮搭配</h2>
          <span className="ig-section-desc">IconPlus 嵌入原生按钮，在线图标 + H5 组件组合</span>
        </div>
        <div className="ig-btn-row">
          <button className="ig-demo-btn ig-demo-btn-primary">
            <IconPlusSearch iconSize="0.875rem" iconColor={['currentcolor']} type="filled" />
            查询
          </button>
          <button className="ig-demo-btn">
            <IconPlusDownload iconSize="0.875rem" iconColor={['currentcolor']} />
            下载
          </button>
          <button className="ig-demo-btn">
            <IconPlusLock iconSize="0.875rem" iconColor={['currentcolor']} />
            锁定
          </button>
          <button className="ig-demo-btn ig-demo-btn-icon" title="云端设置">
            <IconPlusCloud iconSize="1rem" iconColor={['currentcolor']} />
          </button>
        </div>
      </section>

      <div className="ig-iconplus-note">
        <Icon src="/uploads/icons/info.svg" size="0.875rem" />
        <span>IconPlus 图标需联网从 icon+ 图标库在线加载，离线或非内网环境下显示空白占位</span>
      </div>

      <footer className="ig-footer">
        <span>
          Icon 本地图标（Lucide）+ IconPlus 在线图标 {iconPlusIcons.length} 个（华为 icon+）· 共 12 种用法演示
        </span>
      </footer>
    </div>
  );
}
