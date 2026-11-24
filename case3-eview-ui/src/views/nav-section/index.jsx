import { useState, useEffect } from "react";
import Tab, { TabItem } from "@cloudsop/eview-ui/Tab";
import Accordion from "@cloudsop/eview-ui/Accordion";
import Crumbs from "@cloudsop/eview-ui/Crumbs";
import Paging from "@cloudsop/eview-ui/Paging";
import Toggle from "@cloudsop/eview-ui/Toggle";
import { SvgIcon, getIconBase64 } from "@/components/svg-icon";
import IconTextButton from "@/components/icon-text-button";
import Chart from "@/shared/Chart";
import SectionBlock from "../../components/section-block/index.jsx";
import DemoBlock from "../../components/demo-block/index.jsx";
import { LINE_TREND_DATA } from "../../mock/chart.js";
import "./index.css";

const ANCHOR_TARGETS = [
  { id: "anc-a", title: "接入总览", desc: "本季度新增接入 48 台，自动发现占比 71%。" },
  { id: "anc-b", title: "容量分布", desc: "风电 46% / 光伏 28% / 储能 16% / 充电网 10%。" },
  { id: "anc-c", title: "告警趋势", desc: "近 30 天告警量环比下降 12%，主要集中在雨季光伏组串。" },
  { id: "anc-d", title: "巡检记录", desc: "累计完成 11 轮次巡检，发现问题 23 项，已闭环 21 项。" },
];

export default function NavSection() {
  const [tabIndex, setTabIndex] = useState(0);
  const [menuKey, setMenuKey] = useState("device-list");
  const [page, setPage] = useState({ current: 3, pageSize: 10 });
  const [autoSync, setAutoSync] = useState(true);
  const [scrollBox, setScrollBox] = useState(null);
  const [activeAnchor, setActiveAnchor] = useState("anc-a");
  const [menuIcons, setMenuIcons] = useState({});

  // Accordion data[].icon 收 string（base64 路径），用 getIconBase64 异步预加载（见 Icon.md）
  useEffect(() => {
    let mounted = true;
    const iconNames = ["gauge", "server", "bell", "settings", "house"];
    Promise.all(
      iconNames.map(async (name) => {
        const base64 = await getIconBase64(name, { size: 14 });
        return [name, base64];
      })
    ).then((entries) => {
      if (!mounted) return;
      const map = {};
      entries.forEach(([k, v]) => { map[k] = v; });
      setMenuIcons(map);
    });
    return () => { mounted = false; };
  }, []);

  const menuData = [
    { title: "工作台", value: "workbench", icon: menuIcons.gauge },
    {
      title: "设备管理",
      value: "device",
      icon: menuIcons.server,
      children: [
        { title: "设备列表", value: "device-list" },
        { title: "分组管理", value: "device-group" },
      ],
    },
    { title: "告警中心", value: "alarm", icon: menuIcons.bell },
    { title: "系统设置", value: "settings", icon: menuIcons.settings },
  ];

  const menuLabel = (() => {
    for (const item of menuData) {
      if (item.value === menuKey) return item.title;
      if (item.children) {
        const sub = item.children.find((c) => c.value === menuKey);
        if (sub) return `${item.title} / ${sub.title}`;
      }
    }
    return menuKey;
  })();

  const handleAnchorClick = (id) => {
    setActiveAnchor(id);
    if (scrollBox) {
      const el = document.getElementById(id);
      if (el) {
        scrollBox.scrollTo({ top: el.offsetTop - scrollBox.offsetTop, behavior: "smooth" });
      }
    }
  };

  return (
    <SectionBlock
      id="sec-nav"
      index="05"
      title="导航组件"
      description="Tabs、Menu、Breadcrumb、Pagination、Anchor 导航组件示例。"
    >
      <DemoBlock
        spanFull
        bare
        title="Tabs 页签"
        note="常规页签用 main；次级页签嵌套使用 sub；右上角可挂额外操作。"
      >
        <div className="tab-bar-wrap">
          <Tab
            selectedIndex={tabIndex}
            draggable={false}
            onClick={(index) => setTabIndex(index)}
            style={{ flex: 1 }}
          >
            <TabItem title="概览">
              <div className="tabs-pane">
                <p className="pane-text">
                  集群总装机 1,280 MW，运行中 118 台；今日完成发电量 2.9 GWh，计划完成率 104%。
                </p>
                <Tab type="sub" draggable={false}>
                  <TabItem title="实时快照">
                    <div className="tabs-pane sub-pane">
                      <div className="pane-metrics">
                        <div className="pane-metric">
                          <span className="metric-num">96.4%</span>
                          <span className="metric-label">综合在线率</span>
                        </div>
                        <div className="pane-metric">
                          <span className="metric-num">318 MW</span>
                          <span className="metric-label">实时出力</span>
                        </div>
                        <div className="pane-metric">
                          <span className="metric-num">2</span>
                          <span className="metric-label">活动告警</span>
                        </div>
                      </div>
                    </div>
                  </TabItem>
                  <TabItem title="近 24 小时">
                    <div className="tabs-pane sub-pane">
                      <p className="pane-text">近 24 小时出力平稳，峰值出现在 13:40（322 MW），无越限记录。</p>
                    </div>
                  </TabItem>
                </Tab>
              </div>
            </TabItem>
            <TabItem title="趋势">
              <div className="tabs-pane">
                <Chart
                  name="LineChart"
                  option={{
                    data: LINE_TREND_DATA,
                    xAxis: { data: "月份", name: "时间" },
                    yAxisTitle: "有功功率 (MW)",
                    smooth: true,
                  }}
                  style={{ height: "13rem" }}
                />
              </div>
            </TabItem>
            <TabItem title="配置">
              <div className="tabs-pane">
                <div className="switch-line">
                  <div>
                    <p className="nav-switch-title">指标自动同步</p>
                    <p className="nav-switch-desc">每 5 分钟从采集网关拉取最新指标</p>
                  </div>
                  <Toggle toggled={autoSync} onToggle={(v) => setAutoSync(v)} />
                </div>
                <div className="switch-line">
                  <div>
                    <p className="nav-switch-title">只读模式</p>
                    <p className="nav-switch-desc">开启后页面内所有写操作仅记录不执行</p>
                  </div>
                  <Toggle />
                </div>
              </div>
            </TabItem>
          </Tab>
          <IconTextButton icon="download" iconSize={14} size="small" text="导出" />
        </div>
      </DemoBlock>

      <DemoBlock title="Menu 侧边导航" note="侧边导航使用 Accordion：一级带图标，二级纯文字，展开宽度 16rem。">
        <div className="stage-col">
          <Accordion
            data={menuData}
            selectedValue={menuKey}
            defaultOpenKeys={["device"]}
            enableMultiOpen={false}
            onClick={(node) => {
              if (!node.children || node.children.length === 0) {
                setMenuKey(node.value);
              }
            }}
            style={{ width: "16rem" }}
          />
          <p className="nav-hint">当前选中：{menuLabel}</p>
        </div>
      </DemoBlock>

      <DemoBlock title="Anchor 锚点" note="页面内定位跳转；本示例使用独立滚动容器。">
        <div className="anchor-demo">
          {/* TODO(eview-ui): antd Anchor 无对应，手写锚点导航（见 handwrite-templates.md） */}
          <ul className="anchor-nav">
            {ANCHOR_TARGETS.map((t) => (
              <li key={t.id} className={activeAnchor === t.id ? "active" : ""}>
                <a className="link-action" onClick={() => handleAnchorClick(t.id)}>{t.title}</a>
              </li>
            ))}
          </ul>
          <div className="anchor-scroll" ref={setScrollBox}>
            {ANCHOR_TARGETS.map((t) => (
              <section key={t.id} id={t.id} className="anchor-target">
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </section>
            ))}
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Breadcrumb 面包屑" note="展示当前页面在层级结构中的位置；路径过长可折叠为下拉。">
        <div className="stage-col">
          <Crumbs
            data={[
              { title: "首页", url: "#sec-nav" },
              { title: "设备管理" },
              { title: "设备列表" },
              { title: "GW-0007" },
            ]}
          />
          <Crumbs
            data={[
              { title: "工作台", icon: menuIcons.house },
              { title: "报表中心" },
              { title: "季度运行报告" },
            ]}
            seprator="/"
          />
          {/* TODO(eview-ui): Crumbs 无下拉折叠菜单能力，原 antd Breadcrumb menu 折叠改为平铺 */}
          <Crumbs
            data={[
              { title: "首页" },
              { title: "设备管理" },
              { title: "设备列表" },
            ]}
          />
          <p className="nav-hint">视觉权重低于页面标题，不替代主导航。</p>
        </div>
      </DemoBlock>

      <DemoBlock title="Pagination 分页器" note="带总记录数、每页条数切换与快速跳转。">
        <div className="stage-col">
          <Paging
            recordCount={64}
            currentPage={page.current}
            pageSize={page.pageSize}
            pageSizeOptions={[10, 20, 50]}
            onPageChange={(p) => setPage({ ...page, current: p })}
            onPageSizeChange={(s) => setPage({ ...page, pageSize: s })}
          />
          <p className="nav-hint">翻页保留筛选条件；置于数据容器底部右对齐。</p>
        </div>
      </DemoBlock>
    </SectionBlock>
  );
}
