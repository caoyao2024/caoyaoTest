import { useState } from "react";
import TablePro from "@cloudsop/eview-ui/TablePro";
import Tag from "@cloudsop/eview-ui/Tag";
import Tree from "@cloudsop/eview-ui/Tree";
import TimeLine from "@cloudsop/eview-ui/TimeLine";
import PanelE from "@cloudsop/eview-ui/Panel";
import Carousel from "@cloudsop/eview-ui/Carousel";
import ProgressBar from "@cloudsop/eview-ui/ProgressBar";
import Loader from "@cloudsop/eview-ui/Loader";
import Wizards from "@cloudsop/eview-ui/Wizards";
import DialogPro from "@cloudsop/eview-ui/DialogPro";
import Drawer from "@cloudsop/eview-ui/Drawer";
import Button from "@cloudsop/eview-ui/Button";
import TextField from "@cloudsop/eview-ui/TextField";
import SelectPro from "@cloudsop/eview-ui/SelectPro";
import { SvgIcon } from "@/components/svg-icon";
import { useToastFn } from "@/components/app-toast";
import SectionBlock from "../../components/section-block/index.jsx";
import DemoBlock from "../../components/demo-block/index.jsx";
import { DEVICE_LIST, DEVICE_STATUS_MAP, DEVICE_TYPE_COLOR } from "../../mock/device.js";
import "./index.css";

const { Panel, PanelItem } = PanelE;

const CAROUSEL_SLIDES = [
  { key: "a", icon: "zap", title: "风机集群", desc: "单日发电量 4.2 GWh，环比 +6.3%", cls: "slide-a" },
  { key: "b", icon: "sun", title: "光伏矩阵", desc: "午间峰值功率 318 MW", cls: "slide-b" },
  { key: "c", icon: "battery-charging", title: "储能电站", desc: "当前 SOC 82%，充放电循环 1,204 次", cls: "slide-c" },
  { key: "d", icon: "gauge", title: "充电网络", desc: "在线率 98.6%，周充电 12.8 万度", cls: "slide-d" },
];

const TREE_DATA = [
  {
    text: "华东基地",
    id: "hd",
    children: [
      { text: "海上风电群", id: "hd-offshore" },
      { text: "分布式光伏群", id: "hd-pv" },
      { text: "城市充电网", id: "hd-cp" },
    ],
  },
  {
    text: "华北基地",
    id: "hb",
    children: [
      { text: "张家口风电群", id: "hb-wind" },
      { text: "承德光伏群", id: "hb-pv" },
    ],
  },
  {
    text: "华南基地",
    id: "hn",
    children: [
      { text: "储能集群", id: "hn-ess" },
      { text: "湾区充电网", id: "hn-cp" },
    ],
  },
];

const STATUS_OPTIONS = Object.keys(DEVICE_STATUS_MAP).map((s) => ({ text: s, value: s }));

// TODO(eview-ui): antd Empty 无对应，手写空状态（见 handwrite-templates.md §5）
function AppEmpty({ description = "暂无数据" }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "32px 16px", color: "var(--color-text-secondary, #999)",
    }}>
      <SvgIcon src="inbox" size={48} />
      <p style={{ marginTop: "12px", marginBottom: 0, fontSize: "14px" }}>{description}</p>
    </div>
  );
}

export default function DataSection() {
  const toast = useToastFn();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [detail, setDetail] = useState(null);
  const [editing, setEditing] = useState(null);
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState(undefined);
  const [removing, setRemoving] = useState(null);
  const [treePicked, setTreePicked] = useState("华东基地 · 海上风电群");

  const columns = [
    {
      title: "设备名称",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name, "zh"),
      render: (v, record) => (
        <a className="link-action" onClick={() => setDetail(record)}>
          {v}
        </a>
      ),
    },
    { title: "设备编码", dataIndex: "code" },
    {
      title: "类型",
      dataIndex: "type",
      render: (v) => <Tag type="status" color={DEVICE_TYPE_COLOR[v]}>{v}</Tag>,
    },
    {
      title: "状态",
      dataIndex: "status",
      render: (v) => <Tag type="status" color={DEVICE_STATUS_MAP[v].color}>{v}</Tag>,
    },
    {
      title: "装机容量 (MW)",
      dataIndex: "capacity",
      align: "right",
      sorter: (a, b) => a.capacity - b.capacity,
    },
    {
      title: "健康度",
      dataIndex: "health",
      align: "right",
      sorter: (a, b) => a.health - b.health,
      render: (v) => `${v}%`,
    },
    { title: "负责人", dataIndex: "owner" },
    {
      title: "更新时间",
      dataIndex: "updatedAt",
      width: "11rem",
      sorter: (a, b) => a.updatedAt.localeCompare(b.updatedAt),
    },
    {
      title: "操作",
      dataIndex: "op",
      fixed: "right",
      width: "7.5rem",
      render: (_, record) => (
        <div className="table-op">
          <SvgIcon src="eye" size="0.875rem" className="op-icon" title="查看" onClick={() => setDetail(record)} />
          <SvgIcon
            src="pencil"
            size="0.875rem"
            className="op-icon"
            title="编辑"
            onClick={() => {
              setEditName(record.name);
              setEditStatus(record.status);
              setEditing(record);
            }}
          />
          <SvgIcon src="trash-2" size="0.875rem" className="op-icon op-danger" title="删除" onClick={() => setRemoving(record)} />
        </div>
      ),
    },
  ];

  const stepsBasic = [
    { text: "接入登记", value: "1", description: "完成基础信息录入" },
    { text: "参数配置", value: "2", description: "阈值与采集频率" },
    { text: "健康检查", value: "3", description: "连通性与质量校验" },
    { text: "上线运行", value: "4", description: "纳入监控调度" },
  ];
  const stepsError = [
    { text: "接入登记", value: "1" },
    { text: "参数配置", value: "2" },
    { text: "健康检查", value: "3", description: "校验未通过", status: "error" },
    { text: "上线运行", value: "4" },
  ];
  const stepsVertical = [
    { text: "版本构建", value: "1", description: "镜像构建完成" },
    { text: "灰度发布", value: "2", description: "10% 流量观察中" },
    { text: "全量发布", value: "3", description: "等待灰度结论" },
  ];

  return (
    <SectionBlock
      id="sec-data"
      index="03"
      title="数据展示"
      description="Table、Tree、Timeline、Collapse、Carousel、Empty、Progress、Spin、Steps 等展示组件。"
    >
      {toast.node}
      <DemoBlock
        spanFull
        bare
        title="Table 表格"
        note="内置排序、行选择、分页与图标操作列；点击名称或查看图标打开详情抽屉。"
      >
        <TablePro
          columns={columns}
          dataset={DEVICE_LIST}
          rowKey="code"
          selection={{ type: "checkbox", selectedRowKeys, onChange: (keys) => setSelectedRowKeys(keys) }}
          sortOrderList={["ascend", "descend"]}
          columnResizable={false}
          scroll={{ x: "72rem" }}
          pagination={{ recordCount: DEVICE_LIST.length, pageSize: 10, pageSizeOptions: [10, 20, 50] }}
        />
      </DemoBlock>

      <DemoBlock title="Tree 结构树" note="浏览分区 / 设备层级，选中节点在下方回显。">
        <div className="stage-col">
          <div className="tree-box">
            <Tree
              expandedKeys={["hd"]}
              selectedKeys={["hd-offshore"]}
              enableMultiSelect={false}
              onSelect={(_keys, node) => setTreePicked(node ? node.text : "")}
              data={TREE_DATA}
            />
          </div>
          <p className="data-hint">
            <SvgIcon src="corner-down-right" size="0.875rem" />
            当前选中：{treePicked}
          </p>
        </div>
      </DemoBlock>

      <DemoBlock title="Timeline 时间轴" note="按时间顺序展示运维事件流转。">
        <TimeLine
          data={[
            {
              iconType: "success",
              content: (
                <div>
                  <p className="tl-title">固件升级完成</p>
                  <p className="tl-desc">风机主控固件 v3.2.1 全量推送完成</p>
                  <p className="tl-time">2026-11-11 09:24</p>
                </div>
              ),
            },
            {
              iconType: "default",
              content: (
                <div>
                  <p className="tl-title">巡检任务派发</p>
                  <p className="tl-desc">第 4 季度巡检单已同步至 6 位工程师</p>
                  <p className="tl-time">2026-11-10 16:02</p>
                </div>
              ),
            },
            {
              iconType: "error",
              content: (
                <div>
                  <p className="tl-title">越限告警</p>
                  <p className="tl-desc">ESS-1013 电池温差超阈值，已自动降功率</p>
                  <p className="tl-time">2026-11-10 03:41</p>
                </div>
              ),
            },
            {
              iconType: "default",
              content: (
                <div>
                  <p className="tl-title">例行维护完成</p>
                  <p className="tl-desc">PV-2031 组串清洗与 EL 检测</p>
                  <p className="tl-time">2026-11-08 11:15</p>
                </div>
              ),
            },
          ]}
        />
      </DemoBlock>

      <DemoBlock title="Collapse 折叠面板" note="手风琴模式，面板头部可带辅助信息。">
        <Panel selectedIndex={[0]} enableMultiExpand={false}>
          <PanelItem title="如何批量导入设备台账？">
            <p className="collapse-text">
              在设备列表右上角选择「导入」，下载标准模板后按列填写，支持 xls / csv 两种格式，单次最多 5,000 行。
            </p>
          </PanelItem>
          <PanelItem title="告警阈值支持动态调整吗？">
            <p className="collapse-text">
              支持。进入「告警中心 → 规则管理」，按设备族或单台设备调整阈值，修改后 5 分钟内生效。
            </p>
          </PanelItem>
          <PanelItem title="如何导出历史运行报表？">
            <p className="collapse-text">
              在「报表中心」选择时间范围与指标维度，点击导出后任务进入后台队列，完成后可在消息中心下载。
            </p>
          </PanelItem>
        </Panel>
      </DemoBlock>

      <DemoBlock title="Carousel 走马灯" note="自动轮播的业务概要卡片，支持指示点导航。">
        <div className="stage-col">
          <Carousel autoplay autoplayInterval={3000}>
            {CAROUSEL_SLIDES.map((s) => (
              <div key={s.key}>
                <div className={`carousel-slide ${s.cls}`}>
                  <SvgIcon src={s.icon} size="1.5rem" />
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </Carousel>
          <p className="data-hint">
            <SvgIcon src="corner-down-right" size="0.875rem" />
            自动轮播 · 4 张业务概要卡
          </p>
        </div>
      </DemoBlock>

      <DemoBlock title="Progress 进度条" note="线形 / 成功 / 异常 / 环形 / 仪表五种形态。">
        <div className="stage-col">
          <div className="progress-line">
            <span className="row-label">进行中</span>
            <div className="progress-fill">
              <ProgressBar current={68} />
            </div>
          </div>
          <div className="progress-line">
            <span className="row-label">已完成</span>
            <div className="progress-fill">
              <ProgressBar current={100} />
            </div>
          </div>
          <div className="progress-line">
            <span className="row-label">异常</span>
            <div className="progress-fill">
              {/* TODO(eview-ui): ProgressBar 无 success/exception 状态色，按值展示 */}
              <ProgressBar current={42} />
            </div>
          </div>
          <div className="progress-line">
            <span className="row-label">环形</span>
            {/* TODO(eview-ui): ProgressBar 无 circle/dashboard 形态，暂以线形替代 */}
            <ProgressBar current={82} />
            <span className="data-hint">集群资源利用率</span>
          </div>
          <div className="progress-line">
            <span className="row-label">仪表</span>
            <ProgressBar current={76} />
            <span className="data-hint">今日计划完成率</span>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Empty / Spin" note="空状态占位与局部加载等待。">
        <div className="stage-col">
          <div className="empty-box">
            <AppEmpty description="暂无告警数据" />
          </div>
          <div className="demo-row">
            <span className="row-label">Spin</span>
            <Loader isOpen />
            <Loader isOpen desc="指标加载中…" />
            <div className="spin-wrap">
              <Loader isOpen type="local" desc="指标加载中…">
                <div className="spin-box">设备指标区域</div>
              </Loader>
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock
        spanFull
        title="Steps 步骤条"
        note="横向流程（含错误态）与纵向步骤。错误步骤同时给出原因与动作。"
      >
        <div className="steps-grid">
          <div>
            <p className="steps-caption">接入流程 · 进行中</p>
            <Wizards currentStep={stepsBasic[1].value} data={stepsBasic} />
          </div>
          <div>
            <p className="steps-caption">接入流程 · 异常</p>
            <Wizards currentStep={stepsError[2].value} data={stepsError} />
            <p className="steps-error-tip">
              <SvgIcon src="circle-alert" size="0.875rem" />
              传感器心跳超时：请检查现场网络后，重新发起健康检查。
            </p>
          </div>
          <div>
            <p className="steps-caption">纵向发布流程</p>
            <Wizards currentStep={stepsVertical[1].value} data={stepsVertical} orientation="vertical" />
          </div>
        </div>
      </DemoBlock>

      {/* 详情抽屉 */}
      <Drawer
        title={`设备详情 · ${detail?.code || ""}`}
        width="30rem"
        visible={!!detail}
        onClose={() => setDetail(null)}
        footer={
          <div className="drawer-footer">
            <Button text="关闭" onClick={() => setDetail(null)} />
            <Button
              status="primary"
              text="保存修改"
              onClick={() => {
                setDetail(null);
                toast.success("详情修改已保存");
              }}
            />
          </div>
        }
      >
        {detail && (
          <div className="detail-body">
            <div className="detail-tags">
              <Tag type="status" color={DEVICE_TYPE_COLOR[detail.type]}>{detail.type}</Tag>
              <Tag type="status" color={DEVICE_STATUS_MAP[detail.status].color}>{detail.status}</Tag>
            </div>
            <div className="detail-rows">
              <span className="detail-k">设备名称</span>
              <span>{detail.name}</span>
              <span className="detail-k">装机容量</span>
              <span>{detail.capacity} MW</span>
              <span className="detail-k">健康度</span>
              <span>{detail.health}%</span>
              <span className="detail-k">负责人</span>
              <span>{detail.owner}</span>
              <span className="detail-k">更新时间</span>
              <span>{detail.updatedAt}</span>
            </div>
            <p className="detail-desc">{detail.desc}</p>
          </div>
        )}
      </Drawer>

      {/* 编辑弹窗 */}
      <DialogPro
        isOpen={!!editing}
        onClose={() => setEditing(null)}
        customHeader={`编辑设备 · ${editing?.code || ""}`}
        size={[520, "auto"]}
      >
        <div className="modal-form">
          <label className="field-label required" htmlFor="edit-name">设备名称</label>
          <TextField id="edit-name" value={editName} onChange={(value) => setEditName(value)} />
          <label className="field-label">运行状态</label>
          <SelectPro
            style={{ width: "100%" }}
            value={editStatus}
            onChange={(value) => setEditStatus(value)}
            options={STATUS_OPTIONS}
          />
        </div>
        <div className="dialog-footer">
          <Button text="取消" onClick={() => setEditing(null)} />
          <Button
            status="primary"
            text="保存"
            onClick={() => {
              setEditing(null);
              toast.success("设备信息已更新");
            }}
          />
        </div>
      </DialogPro>

      {/* 删除确认 */}
      <DialogPro
        isOpen={!!removing}
        onClose={() => setRemoving(null)}
        customHeader="删除确认"
        size={[480, "auto"]}
      >
        <p className="delete-text">
          确定删除设备 <strong>{removing?.name}</strong>（{removing?.code}）吗？删除后不可恢复。
        </p>
        <div className="dialog-footer">
          <Button text="取消" onClick={() => setRemoving(null)} />
          <Button
            status="risk"
            text="删除"
            onClick={() => {
              toast.success(`设备 ${removing?.name} 已删除`);
              setRemoving(null);
            }}
          />
        </div>
      </DialogPro>
    </SectionBlock>
  );
}
