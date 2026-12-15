import { useState, useMemo } from "react";
import { Input, Segmented, Tooltip } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { IconPlus } from "../../../public/shared/icon-plus.jsx";
import { useApp } from "../../context.jsx";
import { iconCategories, iconSizes, functionalColors, iconPlusIcons, iconPlusVariants } from "../../mock/icons.js";
import "./index.css";

export default function IconGallery() {
  const { isDark, toggleDark } = useApp();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [iconSize, setIconSize] = useState("1.5rem");
  const [iconPlusVariant, setIconPlusVariant] = useState("lined");

  const filteredCategories = useMemo(() => {
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const matched = [];
      for (const cat of iconCategories) {
        const icons = cat.icons.filter(
          (item) =>
            item.icon.includes(q) ||
            cat.title.toLowerCase().includes(q) ||
            cat.description.toLowerCase().includes(q)
        );
        if (icons.length > 0) {
          matched.push({ ...cat, icons });
        }
      }
      return matched;
    }
    if (activeCategory === "all") return iconCategories;
    return iconCategories.filter((c) => c.key === activeCategory);
  }, [search, activeCategory]);

  const totalIcons = useMemo(
    () => iconCategories.reduce((sum, c) => sum + c.icons.length, 0),
    []
  );

  const categoryOptions = [
    { label: `全部 (${totalIcons})`, value: "all" },
    ...iconCategories.map((c) => ({
      label: `${c.title} (${c.icons.length})`,
      value: c.key,
    })),
  ];

  const sizeOptions = iconSizes.map((s) => ({ label: s.label, value: s.value }));

  return (
    <div className="icon-gallery-page">
      <header className="ig-header">
        <div className="ig-header-left">
          <Icon src="./public/uploads/icons/layout-dashboard.svg" size="1.5rem" />
          <h1 className="ig-title">Lucide 图标测试集</h1>
        </div>
        <button className="ig-theme-toggle" onClick={toggleDark} title="切换深色模式">
          <Icon
            src={isDark ? "./public/uploads/icons/sun.svg" : "./public/uploads/icons/moon.svg"}
            size="1.25rem"
          />
          <span>{isDark ? "浅色" : "深色"}</span>
        </button>
      </header>

      <section className="ig-toolbar">
        <div className="ig-search">
          <Input
            placeholder="搜索图标名称或分类…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            suffix={
              <Icon src="./public/uploads/icons/search.svg" size="0.875rem" />
            }
            allowClear
          />
        </div>
        <div className="ig-filters">
          <Segmented
            options={sizeOptions}
            value={iconSize}
            onChange={setIconSize}
          />
        </div>
      </section>

      <div className="ig-category-nav">
        <Segmented
          options={categoryOptions}
          value={activeCategory}
          onChange={setActiveCategory}
        />
      </div>

      <div className="ig-content">
        {filteredCategories.length === 0 && (
          <div className="ig-empty">
            <Icon src="./public/uploads/icons/search.svg" size="3rem" />
            <p>未找到匹配的图标</p>
          </div>
        )}

        {filteredCategories.map((cat) => (
          <section key={cat.key} className="ig-section">
            <div className="ig-section-header">
              <h2 className="ig-section-title">{cat.title}</h2>
              <span className="ig-section-count">{cat.icons.length} 个</span>
              <span className="ig-section-desc">{cat.description}</span>
            </div>
            <div className="ig-grid">
              {cat.icons.map((item) => (
                <Tooltip title={item.icon} key={item.icon}>
                  <div className="ig-icon-card">
                    <div className="ig-icon-display">
                      <Icon
                        src={`./public/uploads/icons/${item.icon}.svg`}
                        size={iconSize}
                      />
                    </div>
                    <span className="ig-icon-name">{item.icon}</span>
                  </div>
                </Tooltip>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="ig-size-showcase">
        <h2 className="ig-section-title">尺寸参考</h2>
        <div className="ig-size-row">
          {iconSizes.map((s) => (
            <div className="ig-size-item" key={s.value}>
              <Icon src="./public/uploads/icons/star.svg" size={s.value} />
              <span className="ig-size-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ig-color-showcase">
        <h2 className="ig-section-title">语义色彩继承</h2>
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

      <section className="ig-antd-showcase">
        <h2 className="ig-section-title">与 antd 组件搭配</h2>
        <div className="ig-antd-row">
          <button className="ig-demo-btn ig-demo-btn-primary">
            <Icon src="./public/uploads/icons/search.svg" size="0.875rem" />
            查询
          </button>
          <button className="ig-demo-btn">
            <Icon src="./public/uploads/icons/download.svg" size="0.875rem" />
            下载
          </button>
          <button className="ig-demo-btn">
            <Icon src="./public/uploads/icons/trash-2.svg" size="0.875rem" />
            删除
          </button>
          <button className="ig-demo-btn ig-demo-btn-icon" title="设置">
            <Icon src="./public/uploads/icons/settings.svg" size="1rem" />
          </button>
          <button className="ig-demo-btn ig-demo-btn-icon" title="刷新">
            <Icon src="./public/uploads/icons/refresh-cw.svg" size="1rem" />
          </button>
          <div className="ig-demo-input-wrap">
            <Icon src="./public/uploads/icons/user.svg" size="0.875rem" />
            <input className="ig-demo-input" placeholder="账号" />
          </div>
        </div>
      </section>

      <section className="ig-section ig-iconplus-section">
        <div className="ig-section-header">
          <h2 className="ig-section-title">IconPlus 在线图标（华为 icon+ 图标库）</h2>
          <span className="ig-section-count">{iconPlusIcons.length} 个</span>
          <span className="ig-section-desc">运行时在线 fetch，支持多种 variant 与颜色继承</span>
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
                  <IconPlus
                    name={item.name}
                    size={iconSize}
                    variant={iconPlusVariant}
                  />
                </div>
                <span className="ig-icon-name">{item.label}</span>
                <span className="ig-icon-subname">{item.name}</span>
              </div>
            </Tooltip>
          ))}
        </div>
        <div className="ig-iconplus-note">
          <Icon src="./public/uploads/icons/info.svg" size="0.875rem" />
          <span>IconPlus 图标需联网从 icon+ 图标库在线加载，离线或非内网环境下显示空白占位</span>
        </div>
      </section>

      <footer className="ig-footer">
        <span>
          共展示 {totalIcons} 个图标 · 来源 Lucide 图标库 · 构建时自动生成 SVG
        </span>
      </footer>
    </div>
  );
}
