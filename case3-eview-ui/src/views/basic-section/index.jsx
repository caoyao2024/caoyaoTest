import Button from "@cloudsop/eview-ui/Button";
import Tag from "@cloudsop/eview-ui/Tag";
import { SvgIcon } from "@/components/svg-icon";
import IconTextButton from "@/components/icon-text-button";
import { useToastFn } from "@/components/app-toast";
import SectionBlock from "../../components/section-block/index.jsx";
import DemoBlock from "../../components/demo-block/index.jsx";
import "./index.css";

const ICON_SET = [
  "house", "search", "bell", "settings", "user", "server", "cpu",
  "database", "network", "activity", "zap", "gauge", "layers", "box", "palette", "shield-check",
];

const ICON_SIZES = ["0.75rem", "0.875rem", "1rem", "1.25rem", "1.5rem"];

// TODO(eview-ui): antd Badge 无对应，手写徽标（见 handwrite-templates.md §4）
function AppBadge({ count, max = 99, dot = false, children, offset = [-2, 2] }) {
  const overflow = typeof count === "number" && count > max;
  const content = dot ? "" : overflow ? `${max}+` : count;
  const showSup = dot || (typeof count === "number" && count !== 0);
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      {children}
      {showSup && (
        <sup style={{
          position: "absolute", top: offset[0], right: offset[1],
          minWidth: dot ? "8px" : "18px", height: dot ? "8px" : "18px",
          padding: dot ? 0 : "0 5px",
          borderRadius: dot ? "50%" : "9px",
          background: "var(--color-danger, #E02128)", color: "#fff",
          fontSize: "12px", lineHeight: "18px", textAlign: "center", boxSizing: "border-box",
        }}>{content}</sup>
      )}
    </span>
  );
}

// TODO(eview-ui): antd Divider 无页面级对应，手写分割线（见 handwrite-templates.md §9）
function AppDivider({ type = "horizontal", dashed = false, children }) {
  if (type === "vertical") {
    return <span style={{
      display: "inline-block", width: "1px", height: "0.9em", margin: "0 8px",
      verticalAlign: "middle",
      borderLeft: `1px ${dashed ? "dashed" : "solid"} var(--color-border, #d0d5dd)`,
    }} />;
  }
  if (children) {
    return (
      <div style={{ display: "flex", alignItems: "center", margin: "16px 0", gap: "12px" }}>
        <span style={{ flex: 1, borderTop: `1px ${dashed ? "dashed" : "solid"} var(--color-border, #d0d5dd)` }} />
        <span style={{ color: "var(--color-text-secondary, #667085)", fontSize: "13px" }}>{children}</span>
        <span style={{ flex: 1, borderTop: `1px ${dashed ? "dashed" : "solid"} var(--color-border, #d0d5dd)` }} />
      </div>
    );
  }
  return <hr style={{
    border: "none",
    borderTop: `1px ${dashed ? "dashed" : "solid"} var(--color-border, #d0d5dd)`,
    margin: "16px 0",
  }} />;
}

export default function BasicSection() {
  const toast = useToastFn();
  return (
    <SectionBlock
      id="sec-basic"
      index="01"
      title="基础组件"
      description="Button、Icon、Tag、Badge、Divider 的类型与状态示例。"
    >
      {toast.node}
      <DemoBlock title="Button 按钮 · 类型与状态" note="primary / default / dashed / text 四种类型，附危险与禁用状态。">
        <div className="stage-col">
          <div className="demo-row">
            <span className="row-label">类型</span>
            <Button status="primary" text="创建设备" />
            <Button text="同步配置" />
            <Button text="添加规则" />
            <Button text="查看更多" />
          </div>
          <div className="demo-row">
            <span className="row-label">危险</span>
            <Button status="risk" text="删除集群" onClick={() => toast.error("已触发删除流程")} />
            <Button status="risk" text="停用设备" />
          </div>
          <div className="demo-row">
            <span className="row-label">状态</span>
            <Button status="primary" disabled text="同步中" />
            <Button disabled text="已禁用" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Button 按钮 · 尺寸 / 图标 / 链接" note="三档尺寸；图标统一 icon-plus；链接式操作用原生 a + token。">
        <div className="stage-col">
          <div className="demo-row">
            <span className="row-label">尺寸</span>
            <Button size="large" text="大型按钮" />
            <Button text="默认按钮" />
            <Button size="small" text="小型按钮" />
          </div>
          <div className="demo-row">
            <span className="row-label">图标文字</span>
            <IconTextButton icon="plus" iconSize={14} status="primary" text="新建设备" />
            <IconTextButton icon="download" iconSize={14} text="导出台账" />
            <IconTextButton icon="refresh-cw" iconSize={14} text="刷新" onClick={() => toast.success("设备列表已刷新")} />
          </div>
          <div className="demo-row">
            <span className="row-label">链接</span>
            <a className="link-action" onClick={() => toast.info("打开设备详情")}>
              查看详情
            </a>
            <a className="link-action">编辑</a>
            <a className="link-action danger">删除</a>
            <a className="link-action" style={{ pointerEvents: "none", opacity: 0.5 }}>
              禁用链接
            </a>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Tag 标签" note="状态走 preset 语义色，分类走色板预设；支持可关闭交互。">
        <div className="stage-col">
          <div className="demo-row">
            <span className="row-label">状态</span>
            <Tag type="status" color="success">运行中</Tag>
            <Tag type="status" color="primary">传输中</Tag>
            <Tag type="status" color="danger">故障</Tag>
            <Tag type="status" color="warning">维护中</Tag>
            <Tag type="status" color="default">离线</Tag>
          </div>
          <div className="demo-row">
            <span className="row-label">分类</span>
            <Tag type="status" color="#1677FF">风机</Tag>
            <Tag type="status" color="#52C41A">光伏</Tag>
            <Tag type="status" color="#722ED1">储能</Tag>
            <Tag type="status" color="#FA8C16">充电桩</Tag>
          </div>
          <div className="demo-row">
            <span className="row-label">可关闭</span>
            <Tag onClose={() => toast.info("标签已移除")}>华东基地</Tag>
            <Tag onClose={(e) => { e.preventDefault(); toast.info("已阻止关闭"); }}>锁定筛选</Tag>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Badge 徽标" note="依附于图标或文字锚点，用于通知点与数量提示。">
        <div className="stage-col">
          <div className="demo-row">
            <AppBadge count={5}>
              <SvgIcon src="bell" size="1.25rem" />
            </AppBadge>
            <AppBadge count={99}>
              <SvgIcon src="message-square" size="1.25rem" />
            </AppBadge>
            <AppBadge dot>
              <a className="link-action" onClick={() => toast.info("打开消息中心")}>
                消息中心
              </a>
            </AppBadge>
          </div>
          <div className="demo-row">
            <span className="row-label">溢出</span>
            <AppBadge count={108}>
              <SvgIcon src="bell" size="1.25rem" />
            </AppBadge>
            <span className="basic-hint">超过上限显示 99+</span>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock spanFull title="Divider 分割线" note="水平分割（可带标题 / 虚线）、方向标题与行内垂直分割。">
        <div className="divider-grid">
          <div>
            <p className="divider-text">集群负载在峰值时段保持平稳，无越限记录。</p>
            <AppDivider>巡检摘要</AppDivider>
            <p className="divider-text">本季度完成 3 轮巡检，剩余 1 轮计划在 11 月下旬执行。</p>
            <AppDivider dashed />
            <p className="divider-text">历史趋势与基线对比见数据展示区。</p>
          </div>
          <div>
            <AppDivider>左侧标题</AppDivider>
            <p className="divider-text">标题默认居中，可通过内容调整对齐方向。</p>
            <AppDivider>右侧标题</AppDivider>
            <div className="demo-row">
              <span className="divider-inline">运行中</span>
              <AppDivider type="vertical" />
              <span className="divider-inline">告警 2</span>
              <AppDivider type="vertical" />
              <span className="divider-inline">维护 1</span>
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock spanFull title="Icon 图标 · icon-plus" note="统一使用 icon-plus 图标，rem 尺寸随视口等比缩放，支持悬停着色与点击。">
        <div className="stage-col">
          <div className="icon-grid">
            {ICON_SET.map((n) => (
              <span key={n} className="icon-cell">
                <SvgIcon src={n} size="1rem" />
                <span>{n}</span>
              </span>
            ))}
          </div>
          <div className="demo-row">
            <span className="row-label">语义色</span>
            <SvgIcon src="circle-check" size="1rem" color="#09AA71" />
            <SvgIcon src="triangle-alert" size="1rem" color="#F4840C" />
            <SvgIcon src="circle-alert" size="1rem" color="#E02128" />
            <SvgIcon src="info" size="1rem" color="#2070F3" />
          </div>
          <div className="demo-row">
            <span className="row-label">尺寸</span>
            {ICON_SIZES.map((s) => (
              <SvgIcon key={s} src="activity" size={s} />
            ))}
          </div>
          <div className="demo-row">
            <span className="row-label">可点击</span>
            <SvgIcon src="eye" size="0.875rem" className="op-icon" title="查看" onClick={() => toast.info("已查看")} />
            <SvgIcon src="pencil" size="0.875rem" className="op-icon" title="编辑" onClick={() => toast.info("已编辑")} />
            <SvgIcon src="trash-2" size="0.875rem" className="op-icon op-danger" title="删除" onClick={() => toast.info("已删除")} />
          </div>
        </div>
      </DemoBlock>
    </SectionBlock>
  );
}
