// App entry — 组件中的图标用法
// 只展示图标"在 antd 组件中"的用法，每个组件给出 Lucide(Icon) 与 icon+(IconPlus) 对照。
// IconPlus 名称由用户提供，原样传入 name；运行时在线 fetch。

import { ConfigProvider, Empty, Button, Input, Tag, Tooltip, Dropdown, Breadcrumb, Menu } from "antd";
import zhCN from "./public/shared/antd-zh.js";
import { Icon } from "./public/shared/icon.jsx";
import { IconPlus } from "./public/shared/icon-plus.jsx";
import { AppProvider, useApp } from "./src/context.jsx";
import SectionCard from "./src/components/section-card/index.jsx";
import "./src/components/section-card/index.css";
import PageHeader from "./src/views/page-header/index.jsx";
import "./src/views/page-header/index.css";
import {
  BTN_LUCIDE, BTN_ICONPLUS,
  NAV_LUCIDE, NAV_ICONPLUS,
  TAG_LUCIDE, TAG_ICONPLUS,
  DROP_LUCIDE, DROP_ICONPLUS,
  INLINE_LUCIDE, INLINE_ICONPLUS,
} from "./src/mock/icons.js";
import "./app.css";

const ICON = (name) => `./public/uploads/icons/${name}.svg`;

// 声明式轻量提示层（state 驱动，替代命令式 message API）
function ToastLayer() {
  const { toast } = useApp();
  if (!toast) return null;
  return <div className="app-toast" key={toast.id}>{toast.text}</div>;
}

function PageBody() {
  const { notify } = useApp();
  return (
    <div className="app-root">
      <PageHeader />

      <main className="page-content">

        {/* 01 Button */}
        <SectionCard
          index="01"
          title="Button 按钮"
          desc="通过 icon prop 传入图标，配文字按钮；纯图标 Button 已禁用，改用 Icon/IconPlus。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <Button type="primary" icon={<Icon src={ICON("plus")} size="0.875rem" />} onClick={() => notify("新建")}>新建</Button>
              <Button icon={<Icon src={ICON("download")} size="0.875rem" />} onClick={() => notify("导出")}>导出</Button>
              <Button icon={<Icon src={ICON("search")} size="0.875rem" />} onClick={() => notify("查询")}>查询</Button>
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              {BTN_ICONPLUS.map((b) => (
                <Button key={b.name} icon={<IconPlus name={b.name} size="0.875rem" />} onClick={() => notify(b.label)}>{b.label}</Button>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* 02 Input */}
        <SectionCard
          index="02"
          title="Input 输入框"
          desc="搜索图标放 suffix（右侧）；前缀装饰已禁用，左侧附加内容用控件外独立元素。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <Input
                style={{ width: "18rem" }}
                suffix={<Icon src={ICON("search")} size="0.875rem" />}
                allowClear
                onPressEnter={() => notify("已搜索")}
                placeholder="搜索名称、ID 或 IP"
              />
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              <Input
                style={{ width: "18rem" }}
                suffix={<IconPlus name="ic_public_deep_thinking" size="0.875rem" />}
                allowClear
                onPressEnter={() => notify("智能分析")}
                placeholder="智能分析关键词"
              />
            </div>
          </div>
        </SectionCard>

        {/* 03 Menu 侧边导航 */}
        <SectionCard
          className="span-2"
          index="03"
          title="Menu 侧边导航"
          desc="一级菜单项 icon 传 <Icon/> 或 <IconPlus/>；二级子项不带图标。横向导航不用 Menu。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <div className="sidenav-box">
                <Menu
                  mode="inline"
                  selectedKeys={["lc-server"]}
                  items={NAV_LUCIDE.map((it) => ({ key: it.key, label: it.label, icon: <Icon src={ICON(it.icon)} size="0.875rem" /> }))}
                  style={{ width: "12rem", borderInlineEnd: "none", background: "transparent" }}
                />
              </div>
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              <div className="sidenav-box">
                <Menu
                  mode="inline"
                  selectedKeys={["op-serve"]}
                  items={NAV_ICONPLUS.map((it) => ({ key: it.key, label: it.label, icon: <IconPlus name={it.name} size="0.875rem" /> }))}
                  style={{ width: "12rem", borderInlineEnd: "none", background: "transparent" }}
                />
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 04 Tag */}
        <SectionCard
          index="04"
          title="Tag 标签"
          desc="前置图标直接写在 children：<Tag><Icon/>文字</Tag>。状态色走 color 预设，暗色自动跟随。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              {TAG_LUCIDE.map((t) => (
                <Tag color={t.color} key={t.label}>
                  <span className="iw-icon--tight"><Icon src={ICON(t.icon)} size="0.75rem" />{t.label}</span>
                </Tag>
              ))}
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              {TAG_ICONPLUS.map((t) => (
                <Tag color={t.color} key={t.label}>
                  <span className="iw-icon--tight"><IconPlus name={t.name} size="0.75rem" />{t.label}</span>
                </Tag>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* 05 Tooltip */}
        <SectionCard
          index="05"
          title="Tooltip 文字提示"
          desc="图标作 Tooltip 触发子元素；常用于表单标签旁的帮助提示。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <span className="form-label">
                设备名称
                <Tooltip title="唯一标识，创建后不可修改">
                  <Icon className="help-icon" src={ICON("circle-question-mark")} size="0.875rem" />
                </Tooltip>
              </span>
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              <span className="form-label">
                智能分析
                <Tooltip title="点击进入智能分析配置">
                  <IconPlus className="help-icon" name="ic_public_deep_thinking" size="0.875rem" />
                </Tooltip>
              </span>
            </div>
          </div>
        </SectionCard>

        {/* 06 Dropdown */}
        <SectionCard
          index="06"
          title="Dropdown 下拉菜单"
          desc="图标既可作触发器，也可出现在菜单项；选择值用 Select，不放这里。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <Dropdown
                trigger={["click"]}
                menu={{
                  items: DROP_LUCIDE.map((a) => ({
                    key: a.key,
                    label: <span className="iw-icon--tight"><Icon src={ICON(a.icon)} size="0.875rem" />{a.label}</span>,
                    onClick: () => notify(a.label),
                  })),
                }}
              >
                <span className="dd-trigger">
                  <Icon src={ICON("ellipsis-vertical")} size="1.25rem" title="更多操作" />
                </span>
              </Dropdown>
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              <Dropdown
                trigger={["click"]}
                menu={{
                  items: DROP_ICONPLUS.map((a) => ({
                    key: a.key,
                    label: <span className="iw-icon--tight"><IconPlus name={a.name} size="0.875rem" />{a.label}</span>,
                    onClick: () => notify(a.label),
                  })),
                }}
              >
                <span className="dd-trigger">
                  <IconPlus name="ic_public_reset_password" size="1.25rem" title="更多操作" />
                </span>
              </Dropdown>
            </div>
          </div>
        </SectionCard>

        {/* 07 Breadcrumb */}
        <SectionCard
          index="07"
          title="Breadcrumb 面包屑"
          desc="首项用图标强化起点，图标写在 items 的 title 内，items 数据驱动。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <Breadcrumb
                items={[
                  { title: <span className="iw-icon--tight"><Icon src={ICON("house")} size="0.875rem" />首页</span> },
                  { title: "设备管理" },
                  { title: "主机详情" },
                ]}
              />
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              <Breadcrumb
                items={[
                  { title: <span className="iw-icon--tight"><IconPlus name="ic_public_heat_map" size="0.875rem" />监控中心</span> },
                  { title: "热力图" },
                  { title: "区域详情" },
                ]}
              />
            </div>
          </div>
        </SectionCard>

        {/* 08 图标 + 文字行内组合 */}
        <SectionCard
          className="span-2"
          index="08"
          title="图标 + 文字行内组合"
          desc="前置或后置图标，用 inline-flex + spacing-inline 对齐；是按钮/菜单/链接内图标的底层模式。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              {INLINE_LUCIDE.map((it) => (
                <span className="iw-icon" key={it.label}>
                  {!it.trailing && <Icon src={ICON(it.icon)} size="0.875rem" />}
                  {it.label}
                  {it.trailing && <Icon src={ICON(it.icon)} size="0.875rem" />}
                </span>
              ))}
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              {INLINE_ICONPLUS.map((it) => (
                <span className="iw-icon" key={it.label}>
                  {!it.trailing && <IconPlus name={it.name} size="0.875rem" />}
                  {it.label}
                  {it.trailing && <IconPlus name={it.name} size="0.875rem" />}
                </span>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* 09 可点击图标（纯图标操作） */}
        <SectionCard
          index="09"
          title="可点击图标（纯图标操作）"
          desc="设置 onClick 自动带 cursor:pointer；纯图标操作一律用 Icon/IconPlus，不用纯图标 Button。可点击图标必须配 title。"
        >
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--lucide">Lucide · Icon</span>
            <div className="cmp-row__demo">
              <Icon src={ICON("refresh-cw")} size="1.25rem" title="刷新" onClick={() => notify("已刷新")} />
              <Icon src={ICON("settings")} size="1.25rem" title="设置" onClick={() => notify("打开设置")} />
              <Icon src={ICON("share-2")} size="1.25rem" title="分享" onClick={() => notify("分享链接")} />
              <Icon src={ICON("download")} size="1.25rem" title="下载" onClick={() => notify("开始下载")} />
            </div>
          </div>
          <div className="cmp-row">
            <span className="cmp-row__tag cmp-row__tag--iconplus">icon+ · IconPlus</span>
            <div className="cmp-row__demo">
              <IconPlus name="ic_public_reset_password" size="1.25rem" title="重置密码" onClick={() => notify("重置密码")} />
              <IconPlus name="ic_public_batch_deletion" size="1.25rem" title="批量删除" onClick={() => notify("批量删除")} />
              <IconPlus name="ic_public_heat_map" size="1.25rem" title="热力图" onClick={() => notify("热力图")} />
              <IconPlus name="ic_public_checkbox" size="1.25rem" title="勾选配置" onClick={() => notify("勾选配置")} />
            </div>
          </div>
        </SectionCard>

      </main>
      <ToastLayer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ConfigProvider
        locale={zhCN}
        wave={{ disabled: true }}
        renderEmpty={() => <Empty style={{ padding: "2rem 0" }} />}
        empty={{ image: "./public/uploads/empty.svg" }}
        spin={{ indicator: <img src="./public/uploads/loading.svg" alt="" className="custom-spin-indicator" /> }}
      >
        <PageBody />
      </ConfigProvider>
    </AppProvider>
  );
}
