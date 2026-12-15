import { useState } from "react";
import { Input, Segmented, Tooltip } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { IconPlus } from "../../../public/shared/icon-plus.jsx";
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
          <Icon src="./public/uploads/icons/layout-dashboard.svg" size="1.5rem" />
          <h1 className="ig-title">图标用法测试集</h1>
        </div>
        <button className="ig-theme-toggle" onClick={toggleDark} title="切换深色模式">
          <Icon
            src={isDark ? "./public/uploads/icons/sun.svg" : "./public/uploads/icons/moon.svg"}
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
            <Icon src="./public/uploads/icons/house.svg" size="1.5rem" />
            <span>house</span>
          </div>
          <div className="ig-static-item">
            <Icon src="./public/uploads/icons/settings.svg" size="1.5rem" />
            <span>settings</span>
          </div>
          <div className="ig-static-item">
            <Icon src="./public/uploads/icons/bell.svg" size="1.5rem" />
            <span>bell</span>
          </div>
          <div className="ig-static-item">
            <Icon src="./public/uploads/icons/star.svg" size="1.5rem" />
            <span>star</span>
          </div>
          <div className="ig-static-item">
            <Icon src="./public/uploads/icons/heart.svg" size="1.5rem" />
            <span>heart</span>
          </div>
          <div className="ig-static-item">
            <Icon src="./public/uploads/icons/zap.svg" size="1.5rem" />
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
              <Icon src={`./public/uploads/icons/${item.icon}.svg`} size="1rem" />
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
              <Icon src={`./public/uploads/icons/${btn.icon}.svg`} size="0.875rem" />
              {btn.label}
            </button>
          ))}
        </div>
        {clickedIcon && (
          <p className="ig-click-feedback">
            <Icon src="./public/uploads/icons/mouse.svg" size="0.875rem" />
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
                  <Icon src={`./public/uploads/icons/${si.icon}.svg`} size="1rem" />
                </span>
                <span className="ig-device-name">{dev.name}</span>
                <span className="ig-device-ip">{dev.ip}</span>
                <span className="ig-device-status" style={{ color: si.color }}>{si.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ══════════════ 用法5: 与 antd 组件搭配 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 5</span>
          <h2 className="ig-section-title">与 antd 组件搭配</h2>
          <span className="ig-section-desc">Icon 作为 antd 组件的 icon/suffix prop 传入</span>
        </div>
        <div className="ig-antd-row">
          <div className="ig-demo-input-wrap">
            <Icon src="./public/uploads/icons/user.svg" size="0.875rem" />
            <input className="ig-demo-input" placeholder="账号" />
          </div>
          <div className="ig-demo-input-wrap">
            <Icon src="./public/uploads/icons/lock.svg" size="0.875rem" />
            <input className="ig-demo-input" placeholder="密码" type="password" />
          </div>
          <Input
            placeholder="搜索图标…"
            suffix={<Icon src="./public/uploads/icons/search.svg" size="0.875rem" />}
            style={{ width: 200 }}
          />
        </div>
      </section>

      {/* ══════════════ 用法6: 点击交互 + Tooltip ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge">用法 6</span>
          <h2 className="ig-section-title">点击交互 + Tooltip</h2>
          <span className="ig-section-desc">Icon 设置 onClick 和 title，自动带 cursor: pointer</span>
        </div>
        <div className="ig-interactive-row">
          <Tooltip title="刷新数据">
            <Icon
              src="./public/uploads/icons/refresh-cw.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("刷新")}
            />
          </Tooltip>
          <Tooltip title="新增">
            <Icon
              src="./public/uploads/icons/plus.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("新增")}
            />
          </Tooltip>
          <Tooltip title="下载">
            <Icon
              src="./public/uploads/icons/download.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("下载")}
            />
          </Tooltip>
          <Tooltip title="设置">
            <Icon
              src="./public/uploads/icons/settings.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("设置")}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Icon
              src="./public/uploads/icons/trash-2.svg"
              size="1.5rem"
              onClick={() => setClickedIcon("删除")}
            />
          </Tooltip>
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
              <Icon src="./public/uploads/icons/star.svg" size={s.value} />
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
                <Icon src="./public/uploads/icons/bell.svg" size="1.5rem" />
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
            <IconPlus name="user" size="1.5rem" />
            <span>user</span>
          </div>
          <div className="ig-static-item">
            <IconPlus name="setting-network" size="1.5rem" />
            <span>setting-network</span>
          </div>
          <div className="ig-static-item">
            <IconPlus name="home" size="1.5rem" />
            <span>home</span>
          </div>
          <div className="ig-static-item">
            <IconPlus name="shield" size="1.5rem" />
            <span>shield</span>
          </div>
        </div>
      </section>

      {/* ══════════════ 用法P2: IconPlus 循环 map + variant 切换 ══════════════ */}
      <section className="ig-section">
        <div className="ig-section-header">
          <span className="ig-badge ig-badge-plus">P2</span>
          <h2 className="ig-section-title">IconPlus 循环 map + variant 切换</h2>
          <span className="ig-section-desc">iconPlusIcons 数组 map 渲染，Segmented 切换 variant</span>
        </div>
        <div className="ig-iconplus-variant-bar">
          <Segmented
            options={iconPlusVariants.map((v) => ({ label: v.label, value: v.variant }))}
            value={iconPlusVariant}
            onChange={setIconPlusVariant}
          />
        </div>
        <div className="ig-grid">
          {iconPlusIcons.map((item) => (
            <Tooltip title={`icon+: ${item.name}`} key={item.name}>
              <div className="ig-icon-card">
                <div className="ig-icon-display">
                  <IconPlus name={item.name} size={iconSize} variant={iconPlusVariant} />
                </div>
                <span className="ig-icon-name">{item.label}</span>
                <span className="ig-icon-subname">{item.name}</span>
              </div>
            </Tooltip>
          ))}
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
                <IconPlus name="bell" size="1.5rem" color={c.color} />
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
            <IconPlus name="search" size="0.875rem" variant="filled" />
            查询
          </button>
          <button className="ig-demo-btn">
            <IconPlus name="download" size="0.875rem" />
            下载
          </button>
          <button className="ig-demo-btn">
            <IconPlus name="lock" size="0.875rem" />
            锁定
          </button>
          <button className="ig-demo-btn ig-demo-btn-icon" title="云端设置">
            <IconPlus name="cloud" size="1rem" />
          </button>
        </div>
      </section>

      <div className="ig-iconplus-note">
        <Icon src="./public/uploads/icons/info.svg" size="0.875rem" />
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
