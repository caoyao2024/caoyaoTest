import { useState } from "react";
import Button from "@cloudsop/eview-ui/Button";
import DialogPro from "@cloudsop/eview-ui/DialogPro";
import Drawer from "@cloudsop/eview-ui/Drawer";
import TextField from "@cloudsop/eview-ui/TextField";
import SelectPro from "@cloudsop/eview-ui/SelectPro";
import DatePicker from "@cloudsop/eview-ui/DatePicker";
import Tooltip from "@cloudsop/eview-ui/Tooltip";
import Dropdown from "@cloudsop/eview-ui/Dropdown";
import Menu from "@cloudsop/eview-ui/Menu";
import RadioGroup from "@cloudsop/eview-ui/RadioGroup";
import CheckboxGroup from "@cloudsop/eview-ui/CheckboxGroup";
import Toggle from "@cloudsop/eview-ui/Toggle";
import { SvgIcon } from "@/components/svg-icon";
import IconTextButton from "@/components/icon-text-button";
import { useToastFn } from "@/components/app-toast";
import SectionBlock from "../../components/section-block/index.jsx";
import DemoBlock from "../../components/demo-block/index.jsx";
import "./index.css";

const { RangePicker } = DatePicker;

export default function FeedbackSection() {
  const toast = useToastFn();
  const [ruleOpen, setRuleOpen] = useState(false);
  const [ruleName, setRuleName] = useState("");
  const [ruleLevel, setRuleLevel] = useState("urgent");
  const [ruleChannel, setRuleChannel] = useState(["inbox"]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [prefOpen, setPrefOpen] = useState(false);

  // TODO(eview-ui): antd notification 无对应；eview-ui 用 DivMessage 受控渲染近似替代（标题+描述合并为 text）
  const openNotification = (type) => {
    const map = {
      info: "版本发布：组件示例库 v2.4 已发布，新增图表族与锚点导航示例。",
      success: "配置已下发：23 台设备阈值更新完成，平均耗时 1.2 秒。",
      warning: "许可证即将到期：企业版许可证剩余 15 天，请及时续期以免影响告警通道。",
    };
    if (type === "info") toast.info(map.info);
    else if (type === "success") toast.success(map.success);
    else toast.warn(map.warning);
  };

  const handleMenuClick = (key) => {
    if (key === "clean") toast.success("回收站已清空");
    else if (key === "export") toast.success("已导出 CSV 文件");
    else toast.success("设备列表已批量刷新");
  };

  const moreOverlay = (
    <Menu selectable={true} onClick={(e) => handleMenuClick(e.key)}>
      <Menu.Item key="export"><SvgIcon src="download" size={14} /> 导出 CSV</Menu.Item>
      <Menu.Item key="refresh"><SvgIcon src="refresh-cw" size={14} /> 批量刷新</Menu.Item>
      <Menu.Item key="clean"><SvgIcon src="trash-2" size={14} /> 清空回收站</Menu.Item>
    </Menu>
  );

  return (
    <SectionBlock
      id="sec-feedback"
      index="04"
      title="操作反馈"
      description="Modal、Drawer、Message、Notification、Tooltip、Popover、Dropdown 反馈组件。"
    >
      {toast.node}
      <DemoBlock title="Modal 模态弹窗" note="强打断型操作；必须垂直居中，底部按钮组靠右。">
        <div className="stage-col">
          <div className="demo-row">
            <Button status="primary" text="新建告警规则" onClick={() => setRuleOpen(true)} />
            <Button status="risk" text="删除确认" onClick={() => setConfirmOpen(true)} />
          </div>
          <p className="fb-hint">信息表单与危险确认两类弹窗，均居中呈现。</p>
        </div>
      </DemoBlock>

      <DemoBlock title="Drawer 抽屉" note="从边缘滑出，承载信息量更大的过滤面板。">
        <div className="stage-col">
          <div className="demo-row">
            <Button text="右侧过滤抽屉" onClick={() => setFilterOpen(true)} />
            <Button text="左侧偏好抽屉" onClick={() => setPrefOpen(true)} />
          </div>
          <p className="fb-hint">支持左右滑出与自定义底部按钮组。</p>
        </div>
      </DemoBlock>

      <DemoBlock title="Message / Notification" note="轻量全局提示自动消失；角标通知从角落滑出，可手动关闭。">
        <div className="stage-col">
          <div className="demo-row">
            <span className="row-label">Message</span>
            <Button text="成功" onClick={() => toast.success("设备导入完成，共 24 条")} />
            <Button text="警告" onClick={() => toast.warn("离线设备 3 台，导入结果可能不完整")} />
            <Button text="错误" onClick={() => toast.error("配置下发失败，请检查网络")} />
            <Button text="加载中" onClick={() => toast.info("正在导入设备清单…")} />
          </div>
          <div className="demo-row">
            <span className="row-label">通知</span>
            <Button text="信息" onClick={() => openNotification("info")} />
            <Button text="成功" onClick={() => openNotification("success")} />
            <Button text="警告" onClick={() => openNotification("warning")} />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Dropdown 下拉菜单" note="更多操作、导出、批量动作使用下拉菜单承载。">
        <div className="stage-col">
          <Dropdown trigger={["click"]} overlay={moreOverlay}>
            <IconTextButton icon="ellipsis" iconSize={14} text="更多操作" />
          </Dropdown>
          <p className="fb-hint">菜单项保持短动词，同组语法一致。</p>
        </div>
      </DemoBlock>

      <DemoBlock title="Tooltip 文字提示" note="悬浮显示简短提示，可依附于链接、图标与禁用控件。">
        <div className="stage-col">
          <div className="demo-row">
            <Tooltip content="设备运行正常，健康度 98%">
              <a className="link-action">风机 FW-1024</a>
            </Tooltip>
            <Tooltip content="健康度 = 近 30 天无故障运行时长占比">
              <span className="tip-inline">
                <SvgIcon src="info" size="0.875rem" />
                什么是健康度？
              </span>
            </Tooltip>
            <Tooltip content="同步任务排队中，暂不可操作">
              <span>
                <Button disabled text="同步配置" />
              </span>
            </Tooltip>
          </div>
          <div className="demo-row">
            <span className="row-label">方向</span>
            <Tooltip placement="top" content="上方提示">
              <a className="link-action">上</a>
            </Tooltip>
            <Tooltip placement="bottom" content="下方提示">
              <a className="link-action">下</a>
            </Tooltip>
            <Tooltip placement="left" content="左侧提示">
              <a className="link-action">左</a>
            </Tooltip>
            <Tooltip placement="right" content="右侧提示">
              <a className="link-action">右</a>
            </Tooltip>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Popover 气泡卡片" note="点击或悬浮弹出更丰富的信息内容。">
        <div className="stage-col">
          <div className="demo-row">
            <Tooltip
              trigger="click"
              content={
                <div className="pop-rows">
                  <strong>GW-0007 概况</strong>
                  <span className="detail-k">状态</span>
                  <span>运行中 · 健康度 96%</span>
                  <span className="detail-k">容量</span>
                  <span>80.5 MW</span>
                  <span className="detail-k">今日发电</span>
                  <span>412 MWh</span>
                </div>
              }
            >
              <a className="link-action">点击查看概况</a>
            </Tooltip>
            <Tooltip trigger="hover" content="悬浮气泡展示补充说明，移出后自动收起。">
              <span className="tip-inline">悬浮查看</span>
            </Tooltip>
          </div>
          <div className="demo-row">
            <Tooltip trigger="click" content="确认后将对当前筛选结果批量执行该操作。">
              <Button text="按钮触发" />
            </Tooltip>
          </div>
        </div>
      </DemoBlock>

      {/* 新建规则弹窗 */}
      <DialogPro
        isOpen={ruleOpen}
        onClose={() => setRuleOpen(false)}
        customHeader="新建告警规则"
        size={[520, "auto"]}
      >
        <div className="rule-form">
          <label className="field-label required" htmlFor="rule-name">规则名称</label>
          <TextField id="rule-name" placeholder="如：电池温差越限" value={ruleName} onChange={(value) => setRuleName(value)} />
          <label className="field-label">告警级别</label>
          <RadioGroup
            value={ruleLevel}
            onChange={(v) => setRuleLevel(v)}
            data={[
              { value: "notice", text: "提示" },
              { value: "major", text: "重要" },
              { value: "urgent", text: "紧急" },
            ]}
          />
          <label className="field-label">通知方式</label>
          <CheckboxGroup
            value={ruleChannel}
            onChange={(v) => setRuleChannel(v)}
            data={[
              { value: "inbox", text: "站内信" },
              { value: "email", text: "邮件" },
              { value: "sms", text: "短信" },
            ]}
          />
        </div>
        <div className="dialog-footer">
          <Button text="取消" onClick={() => setRuleOpen(false)} />
          <Button
            status="primary"
            text="创建"
            onClick={() => {
              if (!ruleName.trim()) {
                toast.error("请填写规则名称");
                return;
              }
              setRuleOpen(false);
              toast.success(`告警规则「${ruleName}」已创建`);
            }}
          />
        </div>
      </DialogPro>

      {/* 删除确认弹窗 */}
      <DialogPro
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        customHeader="删除确认"
        size={[480, "auto"]}
      >
        <p className="confirm-text">确定删除选中的 3 条告警规则吗？删除后不可恢复。</p>
        <div className="dialog-footer">
          <Button text="取消" onClick={() => setConfirmOpen(false)} />
          <Button
            status="risk"
            text="删除"
            onClick={() => {
              setConfirmOpen(false);
              toast.success("已删除 3 条告警规则");
            }}
          />
        </div>
      </DialogPro>

      {/* 过滤抽屉（右） */}
      <Drawer
        title="过滤条件"
        width="26rem"
        visible={filterOpen}
        onClose={() => setFilterOpen(false)}
        footer={
          <div className="drawer-footer">
            <Button
              text="重置"
              onClick={() => {
                setFilterOpen(false);
                toast.info("已重置过滤条件");
              }}
            />
            <Button
              status="primary"
              text="查询"
              onClick={() => {
                setFilterOpen(false);
                toast.success("已应用过滤条件");
              }}
            />
          </div>
        }
      >
        <div className="filter-form">
          <div className="filter-field">
            <label className="field-label" htmlFor="filter-name">设备名称</label>
            <TextField id="filter-name" placeholder="支持模糊匹配" />
          </div>
          <div className="filter-field">
            <label className="field-label">设备类型</label>
            <SelectPro
              style={{ width: "100%" }}
              placeholder="全部类型"
              options={[
                { value: "风机", text: "风机" },
                { value: "光伏", text: "光伏" },
                { value: "储能", text: "储能" },
                { value: "充电桩", text: "充电桩" },
              ]}
            />
          </div>
          <div className="filter-field">
            <label className="field-label">更新时间</label>
            <RangePicker style={{ width: "100%" }} />
          </div>
        </div>
      </Drawer>

      {/* 通知偏好抽屉（左） */}
      <Drawer
        title="通知偏好"
        placement="left"
        width="22rem"
        visible={prefOpen}
        onClose={() => setPrefOpen(false)}
        footer={
          <div className="drawer-footer">
            <Button text="取消" onClick={() => setPrefOpen(false)} />
            <Button
              status="primary"
              text="保存"
              onClick={() => {
                setPrefOpen(false);
                toast.success("通知偏好已保存");
              }}
            />
          </div>
        }
      >
        <div className="stage-col">
          <div className="stage-between">
            <span className="fb-label">站内通知</span>
            <Toggle toggled />
          </div>
          <div className="stage-between">
            <span className="fb-label">邮件摘要</span>
            <Toggle />
          </div>
          <div className="stage-between">
            <span className="fb-label">短信告警</span>
            <Toggle toggled />
          </div>
        </div>
      </Drawer>
    </SectionBlock>
  );
}
