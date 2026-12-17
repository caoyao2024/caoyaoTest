import { Menu } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { SIDE_NAV_ITEMS } from "../../mock/icons.js";
import "./index.css";

// Layer 4 — 侧边导航演示：Menu 一级项带图标，二级子项不带图标
// 图标通过 antd Menu items 的 icon 字段传入 <Icon />
export default function SideNavDemo() {
  const items = SIDE_NAV_ITEMS.map((it) => ({
    key: it.key,
    label: it.label,
    icon: <Icon src={`./public/uploads/icons/${it.icon}.svg`} size="0.875rem" />,
    children: it.children
      ? it.children.map((c) => ({ key: c.key, label: c.label }))
      : undefined,
  }));

  return (
    <div className="sidenav-demo">
      <Menu
        mode="inline"
        defaultOpenKeys={["device"]}
        selectedKeys={["host"]}
        items={items}
        style={{ width: "16rem", borderInlineEnd: "none", background: "transparent" }}
      />
    </div>
  );
}
