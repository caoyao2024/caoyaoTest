// App entry — 图标用法指南
// 展示 Icon 组件在各种场景中的"用法与用途"，而非枚举图标种类。
//
// Layering:
//   src/context.jsx        全局状态(暗色切换)
//   src/mock/icons.js      用法场景样本数据
//   src/components/section-card/  章节卡片容器
//   src/views/page-header/        页头(标题 + 暗色切换图标)
//   src/views/side-nav-demo/      侧边导航 Menu 图标演示
//   app.jsx                布局骨架 + 各章节组装

import { ConfigProvider, Empty, Button, Input, Tag, Tooltip, Dropdown, Breadcrumb, Menu } from "antd";
import zhCN from "./public/shared/antd-zh.js";
import { Icon } from "./public/shared/icon.jsx";
import { IconPlus } from "./public/shared/icon-plus.jsx";
import { AppProvider, useApp } from "./src/context.jsx";
import SectionCard from "./src/components/section-card/index.jsx";
import "./src/components/section-card/index.css";
import PageHeader from "./src/views/page-header/index.jsx";
import "./src/views/page-header/index.css";
import SideNavDemo from "./src/views/side-nav-demo/index.jsx";
import "./src/views/side-nav-demo/index.css";
import { SIZE_SCALE, COLOR_TOKENS, STATUS_TAGS, CATEGORY_TAGS, STATUS_BLOCKS, ROW_ACTIONS, ICONPLUS_NAMES, ICONPLUS_VARIANTS, ICONPLUS_COLORS, ICONPLUS_NAV, ICONPLUS_ACTIONS } from "./src/mock/icons.js";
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

            {/* S1 基础用法 */}
            <SectionCard
              index="01"
              title="基础用法"
              desc="最基础的调用：<Icon src size />，SVG 经 CSS mask 渲染，颜色继承父元素 currentColor。"
            >
              <div className="sec-row">
                <div className="color-tile">
                  <span className="color-tile__swatch"><Icon src={ICON("house")} size="1.5rem" /></span>
                  <span className="color-tile__label">house</span>
                </div>
                <div className="color-tile">
                  <span className="color-tile__swatch"><Icon src={ICON("search")} size="1.5rem" /></span>
                  <span className="color-tile__label">search</span>
                </div>
                <div className="color-tile">
                  <span className="color-tile__swatch"><Icon src={ICON("bell")} size="1.5rem" /></span>
                  <span className="color-tile__label">bell</span>
                </div>
                <div className="color-tile">
                  <span className="color-tile__swatch"><Icon src={ICON("user")} size="1.5rem" /></span>
                  <span className="color-tile__label">user</span>
                </div>
              </div>
              <p className="sec-note">
                <code className="code-inline">{"<Icon src=\"./public/uploads/icons/house.svg\" size=\"1.5rem\" />"}</code>
                {" "}—— 文件名必须是 Lucide 图标名，构建时自动生成 SVG。
              </p>
            </SectionCard>

            {/* S2 尺寸规范 */}
            <SectionCard
              className="span-2"
              index="02"
              title="尺寸规范"
              desc="size 传 rem 字符串，跟随视口等比缩放。只用推荐刻度，不用 13、22 等非推荐值。"
            >
              <div className="sec-row">
                {SIZE_SCALE.map((s) => (
                  <div className="color-tile" key={s.rem}>
                    <span className="color-tile__swatch"><Icon src={ICON("star")} size={s.rem} /></span>
                    <span className="color-tile__label">{s.px}px · {s.rem}</span>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* S3 颜色继承 */}
            <SectionCard
              className="span-2"
              index="03"
              title="颜色继承（currentColor）"
              desc="SVG 用 CSS mask 渲染，不传 color，跟随父元素 color。给父元素设语义色 token，图标自动同色。"
            >
              <div className="sec-row">
                {COLOR_TOKENS.map((c) => (
                  <div className="color-tile" key={c.label}>
                    <span className="color-tile__swatch" style={{ color: c.token }}>
                      <Icon src={ICON("bell")} size="1.5rem" />
                    </span>
                    <span className="color-tile__label">{c.label}</span>
                  </div>
                ))}
              </div>
              <p className="sec-note">
                暗色模式无需额外处理 —— token 在 <code className="code-inline">.dark</code> 下自动翻转，图标随之翻转。
              </p>
            </SectionCard>

            {/* S4 可点击图标 */}
            <SectionCard
              index="04"
              title="可点击图标（纯图标操作）"
              desc="设置 onClick 后自动带 cursor:pointer；纯图标操作一律用 Icon，不用纯图标 Button。"
            >
              <div className="icon-toolbar">
                <Icon className="icon-toolbar__item" src={ICON("refresh-cw")} size="1.25rem" title="刷新" onClick={() => notify("已刷新")} />
                <Icon className="icon-toolbar__item" src={ICON("settings")} size="1.25rem" title="设置" onClick={() => notify("打开设置")} />
                <Icon className="icon-toolbar__item" src={ICON("download")} size="1.25rem" title="下载" onClick={() => notify("开始下载")} />
                <Icon className="icon-toolbar__item" src={ICON("share-2")} size="1.25rem" title="分享" onClick={() => notify("分享链接")} />
                <Icon className="icon-toolbar__item" src={ICON("printer")} size="1.25rem" title="打印" onClick={() => notify("打印预览")} />
              </div>
              <p className="sec-note">
                可点击图标必须配 <code className="code-inline">title</code> 提供悬停提示，保证可访问性。
              </p>
            </SectionCard>

            {/* S5 图标 + 文字组合 */}
            <SectionCard
              index="05"
              title="图标 + 文字组合"
              desc="前置图标或后置图标，用 inline-flex + 间距对齐。导航、菜单、链接常用后置 chevron。"
            >
              <div className="sec-row">
                <span className="iw-icon"><Icon src={ICON("plus")} size="0.875rem" />新建</span>
                <span className="iw-icon"><Icon src={ICON("funnel")} size="0.875rem" />筛选</span>
                <span className="iw-icon"><Icon src={ICON("download")} size="0.875rem" />导出</span>
                <span className="iw-icon">更多<Icon src={ICON("chevron-down")} size="0.875rem" /></span>
                <span className="iw-icon">下一步<Icon src={ICON("arrow-right")} size="0.875rem" /></span>
                <span className="iw-icon iw-icon--muted"><Icon src={ICON("external-link")} size="0.875rem" />外部链接</span>
              </div>
              <p className="sec-note">
                间距用 <code className="code-inline">var(--spacing-inline)</code>（8px），与按钮内图标↔文字间距一致。
              </p>
            </SectionCard>

            {/* S6 antd Button 图标 */}
            <SectionCard
              index="06"
              title="antd Button 图标"
              desc="通过 icon prop 传入 <Icon />，配文字按钮。同一按钮组结构保持一致（统一图标+文字）。"
            >
              <div className="sec-row">
                <Button type="primary" icon={<Icon src={ICON("plus")} size="0.875rem" />}>新建</Button>
                <Button icon={<Icon src={ICON("search")} size="0.875rem" />}>查询</Button>
                <Button icon={<Icon src={ICON("download")} size="0.875rem" />}>导出</Button>
                <Button icon={<Icon src={ICON("refresh-cw")} size="0.875rem" />}>刷新</Button>
              </div>
              <p className="sec-note">
                纯图标 Button 已禁用 —— 表格操作列、卡片工具栏等一律改用 Icon 组件（见 04）。<code className="code-inline">size</code> 显式传 0.875rem 对齐按钮文字 14px。
              </p>
            </SectionCard>

            {/* S7 Input 搜索图标 */}
            <SectionCard
              index="07"
              title="Input 搜索图标"
              desc="关键词搜索用 Input + suffix 放放大镜（右侧），配 allowClear 与 onPressEnter。前缀装饰已禁用。"
            >
              <Input
                style={{ width: "20rem" }}
                suffix={<Icon src={ICON("search")} size="0.875rem" />}
                allowClear
                onPressEnter={() => notify("已搜索")}
                placeholder="搜索名称、ID 或 IP"
              />
              <p className="sec-note">
                左侧附加内容不用前缀装饰，改用控件外的独立文本或图标。
              </p>
            </SectionCard>

            {/* S8 侧边导航图标 */}
            <SectionCard
              className="span-2"
              index="08"
              title="侧边导航 Menu 图标"
              desc="侧边栏 Menu 一级项可带图标（icon prop 传 <Icon />），二级子项不带图标。横向导航不用 Menu。"
            >
              <div className="sidenav-layout">
                <SideNavDemo />
                <div className="sidenav-layout__desc">
                  <span>· 展开宽度 16rem，收起 3rem，收起态仅保留图标 + Tooltip。</span>
                  <span>· 一级菜单图标随选中态切换品牌色。</span>
                  <span>· 顶部导航不用 Menu，用原生 nav + 图标自写。</span>
                </div>
              </div>
            </SectionCard>

            {/* S9 Tag 状态图标 */}
            <SectionCard
              index="09"
              title="Tag 状态图标"
              desc="标签前置图标直接写在 children 里：<Tag><Icon/>文字</Tag>。状态色走 color 预设，暗色自动跟随。"
            >
              <div className="sec-row">
                {STATUS_TAGS.map((t) => (
                  <Tag color={t.color} key={t.label}>
                    <span className="iw-icon--tight"><Icon src={ICON(t.icon)} size="0.75rem" />{t.label}</span>
                  </Tag>
                ))}
              </div>
              <div className="sec-row" style={{ marginTop: "0.5rem" }}>
                {CATEGORY_TAGS.map((t) => (
                  <Tag key={t.label}>
                    <span className="iw-icon--tight"><Icon src={ICON(t.icon)} size="0.75rem" />{t.label}</span>
                  </Tag>
                ))}
              </div>
            </SectionCard>

            {/* S10 Tooltip 触发图标 */}
            <SectionCard
              index="10"
              title="Tooltip 触发图标"
              desc="表单标签旁的帮助图标，悬停显示说明 —— 用 Icon 作 Tooltip 的触发子元素。"
            >
              <div className="form-label-row">
                <span className="form-label-row__label">
                  设备名称
                  <Tooltip title="唯一标识，创建后不可修改">
                    <Icon className="help-icon" src={ICON("circle-question-mark")} size="0.875rem" />
                  </Tooltip>
                </span>
                <Input style={{ width: "20rem" }} placeholder="请输入设备名称" />
                <span className="form-label-row__label">
                  IP 地址
                  <Tooltip title="支持 IPv4 与 IPv6 格式">
                    <Icon className="help-icon" src={ICON("circle-question-mark")} size="0.875rem" />
                  </Tooltip>
                </span>
                <Input style={{ width: "20rem" }} placeholder="如 192.168.1.1" />
              </div>
            </SectionCard>

            {/* S11 Dropdown 触发图标 */}
            <SectionCard
              index="11"
              title="Dropdown 触发图标"
              desc="更多操作用图标触发 Dropdown，菜单项可带图标。选择值用 Select，不放这里。"
            >
              <div className="sec-row">
                <span className="iw-icon--muted" style={{ font: "var(--font-body-s)" }}>行操作：</span>
                <Dropdown
                  trigger={["click"]}
                  menu={{
                    items: ROW_ACTIONS.map((a) => ({
                      key: a.key,
                      label: <span className="iw-icon--tight"><Icon src={ICON(a.icon)} size="0.875rem" />{a.label}</span>,
                      onClick: () => notify(`点击了${a.label}`),
                    })),
                  }}
                >
                  <span className="dd-trigger">
                    <Icon src={ICON("ellipsis-vertical")} size="1.25rem" title="更多操作" />
                  </span>
                </Dropdown>
                <Dropdown
                  trigger={["click"]}
                  menu={{
                    items: [
                      { key: "export-all", label: <span className="iw-icon--tight"><Icon src={ICON("download")} size="0.875rem" />全部导出</span>, onClick: () => notify("已导出") },
                      { key: "import", label: <span className="iw-icon--tight"><Icon src={ICON("upload")} size="0.875rem" />导入</span>, onClick: () => notify("选择文件") },
                      { key: "copy-id", label: <span className="iw-icon--tight"><Icon src={ICON("copy")} size="0.875rem" />复制全部 ID</span>, onClick: () => notify("已复制") },
                    ],
                  }}
                >
                  <span className="dd-trigger">
                    <Icon src={ICON("settings")} size="1.25rem" title="批量操作" />
                  </span>
                </Dropdown>
              </div>
            </SectionCard>

            {/* S12 面包屑图标 */}
            <SectionCard
              index="12"
              title="面包屑图标"
              desc="首项用 home 图标强化起点，items 数据驱动，图标写在 title 内。"
            >
              <Breadcrumb
                items={[
                  { title: <span className="iw-icon--tight"><Icon src={ICON("house")} size="0.875rem" />首页</span> },
                  { title: "设备管理" },
                  { title: "主机详情" },
                ]}
              />
              <p className="sec-note">
                面包屑不替代主导航；深层详情页、配置页使用，一级工作台不用。
              </p>
            </SectionCard>

            {/* S13 状态指示图标 */}
            <SectionCard
              className="span-2"
              index="13"
              title="状态指示图标（强调块）"
              desc="大尺寸图标作状态强调：功能色 container 背景 + 功能色图标 + 主色文字，语义优先。"
            >
              <div className="status-grid">
                {STATUS_BLOCKS.map((b) => (
                  <div className={`status-block status-block--${b.token}`} key={b.label}>
                    <Icon className="status-block__icon" src={ICON(b.icon)} size="2.5rem" />
                    <span className="status-block__text">
                      <span className="status-block__label">{b.label}</span>
                      <span className="status-block__desc">{b.desc}</span>
                    </span>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* S14 空状态 / 加载 */}
            <SectionCard
              className="span-2"
              index="14"
              title="空状态与加载图标"
              desc="用图标表达空数据与加载中状态；加载图标配旋转动画，主色传递进行中语义。"
            >
              <div className="state-row">
                <div className="state-card">
                  <Icon src={ICON("inbox")} size="3rem" />
                  <span>暂无数据</span>
                </div>
                <div className="state-card">
                  <Icon className="spin" src={ICON("loader-circle")} size="1.5rem" />
                  <span>加载中…</span>
                </div>
                <div className="state-card">
                  <Icon src={ICON("folder")} size="3rem" />
                  <span>暂无文件</span>
                </div>
                <div className="state-card">
                  <Icon src={ICON("search")} size="2rem" />
                  <span>无匹配结果</span>
                </div>
              </div>
              <p className="sec-note">
                antd <code className="code-inline">Empty</code> 的占位图由 ConfigProvider 的 <code className="code-inline">empty.image</code>（empty.svg）统一提供；这里展示用 Icon 自建空状态。
              </p>
            </SectionCard>

            {/* S15 PNG 资源图标 */}
            <SectionCard
              index="15"
              title="PNG / 图片资源图标"
              desc="非 .svg 路径用 img 渲染，不支持颜色继承。适合头像、Logo 等位图资源。"
            >
              <div className="sec-row">
                <div className="color-tile">
                  <span className="color-tile__swatch"><Icon src="./public/uploads/user.png" size="2rem" /></span>
                  <span className="color-tile__label">user.png</span>
                </div>
                <div className="color-tile">
                  <span className="color-tile__swatch"><Icon src="./public/uploads/user.png" size="2.5rem" /></span>
                  <span className="color-tile__label">放大</span>
                </div>
              </div>
              <p className="sec-note">
                SVG 走 mask（继承 currentColor、暗色跟随）；PNG/JPG 走 img（原色，不随父色）。需要换色请用 SVG。
              </p>
            </SectionCard>

            {/* S16 icon+ 在线图标（IconPlus） */}
            <SectionCard
              className="span-2"
              index="16"
              title="icon+ 在线图标（IconPlus）"
              desc="用户明确要求 icon+/华为图标库/内网图标时使用。运行时在线 fetch SVG，name 传 icon+ 关键词；颜色可显式传 6 位 hex，不传则继承父元素。"
            >
              {/* A. 全部图标基础展示 */}
              <div className="sub-block">
                <span className="sub-head">A · 全部图标（基础调用，lined，继承颜色）</span>
                <div className="sec-row">
                  {ICONPLUS_NAMES.map((n) => (
                    <div className="color-tile" key={n}>
                      <span className="color-tile__swatch"><IconPlus name={n} size="1.5rem" /></span>
                      <span className="color-tile__label">{n}</span>
                    </div>
                  ))}
                </div>
                <p className="sub-desc">
                  <code className="code-inline">{"<IconPlus name=\"ic_public_serve\" size=\"1.5rem\" />"}</code>
                  {" "}—— name 原样传入 icon+ 关键词，构建时不生成文件，运行时在线获取。
                </p>
              </div>

              <div className="sub-divider" />

              {/* B. 变体 */}
              <div className="sub-block">
                <span className="sub-head">B · 变体 variant（同一图标 ic_public_serve）</span>
                <div className="sec-row">
                  {ICONPLUS_VARIANTS.map((v) => (
                    <div className="color-tile" key={v.variant}>
                      <span className="color-tile__swatch"><IconPlus name="ic_public_serve" variant={v.variant} size="1.5rem" /></span>
                      <span className="color-tile__label">{v.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sub-divider" />

              {/* C. 颜色：显式 hex 与父元素继承 */}
              <div className="sub-block">
                <span className="sub-head">C · 颜色：显式 hex（左）与继承父元素（右）</span>
                <div className="sec-row">
                  {ICONPLUS_COLORS.map((c) => (
                    <div className="color-tile" key={c.label}>
                      <span className="color-tile__swatch"><IconPlus name="ic_public_alert_history" color={c.color} size="1.5rem" /></span>
                      <span className="color-tile__label">{c.label}</span>
                    </div>
                  ))}
                </div>
                <div className="sec-row">
                  {COLOR_TOKENS.slice(0, 6).map((c) => (
                    <div className="color-tile" key={c.label}>
                      <span className="color-tile__swatch" style={{ color: c.token }}>
                        <IconPlus name="ic_public_heat_map" size="1.5rem" />
                      </span>
                      <span className="color-tile__label">{c.label}</span>
                    </div>
                  ))}
                </div>
                <p className="sub-desc">不传 color 时 IconPlus 读取父元素计算色并发给 API；.dark 切换时自动重取。</p>
              </div>

              <div className="sub-divider" />

              {/* D. 组件搭配 */}
              <div className="sub-block">
                <span className="sub-head">D · 组件搭配：Tag / 可点击图标 / Button / Dropdown / Menu</span>

                <div className="sec-row">
                  <Tag color="success"><span className="iw-icon--tight"><IconPlus name="ic_public_serve" size="0.75rem" />服务正常</span></Tag>
                  <Tag color="warning"><span className="iw-icon--tight"><IconPlus name="ic_public_alert_history" size="0.75rem" />告警历史</span></Tag>
                  <Tag color="error"><span className="iw-icon--tight"><IconPlus name="ic_public_batch_deletion" size="0.75rem" />批量删除</span></Tag>
                  <Tag><span className="iw-icon--tight"><IconPlus name="ic_public_checkbox" size="0.75rem" />勾选项</span></Tag>
                </div>

                <div className="icon-toolbar">
                  <IconPlus name="ic_public_reset_password" size="1.25rem" title="重置密码" onClick={() => notify("重置密码")} />
                  <IconPlus name="ic_public_batch_deletion" size="1.25rem" title="批量删除" onClick={() => notify("批量删除")} />
                  <IconPlus name="ic_public_deep_thinking" size="1.25rem" title="智能分析" onClick={() => notify("智能分析")} />
                  <IconPlus name="ic_public_heat_map" size="1.25rem" title="热力图" onClick={() => notify("热力图")} />
                </div>

                <div className="sec-row">
                  <span className="iw-icon"><IconPlus name="ic_public_deep_thinking" size="0.875rem" />智能分析</span>
                  <Button type="primary" icon={<IconPlus name="ic_public_batch_deletion" size="0.875rem" />}>批量删除</Button>
                  <Button icon={<IconPlus name="ic_public_reset_password" size="0.875rem" />}>重置密码</Button>
                  <Dropdown
                    trigger={["click"]}
                    menu={{
                      items: ICONPLUS_ACTIONS.map((a) => ({
                        key: a.key,
                        label: <span className="iw-icon--tight"><IconPlus name={a.name} size="0.875rem" />{a.label}</span>,
                        onClick: () => notify(a.label),
                      })),
                    }}
                  >
                    <span className="dd-trigger">
                      <Icon src={ICON("ellipsis-vertical")} size="1.25rem" title="更多操作" />
                    </span>
                  </Dropdown>
                </div>

                <div className="sidenav-layout">
                  <Menu
                    mode="inline"
                    defaultOpenKeys={["op-group"]}
                    selectedKeys={["op-serve"]}
                    items={ICONPLUS_NAV.map((it) => ({ key: it.key, label: it.label, icon: <IconPlus name={it.name} size="0.875rem" /> }))}
                    style={{ width: "12rem", borderInlineEnd: "none", background: "transparent" }}
                  />
                  <span className="sub-desc">Menu 一级项 icon 同样可传 &lt;IconPlus /&gt;，与 Icon 用法一致。</span>
                </div>
              </div>

              <p className="sec-note">
                IconPlus 仅用于用户明确要求的 icon+ 场景；默认图标一律用 &lt;Icon src&gt;（本地 Lucide）。icon+ 需内网/华为图标库访问，离线时图标位为空占位。
              </p>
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
