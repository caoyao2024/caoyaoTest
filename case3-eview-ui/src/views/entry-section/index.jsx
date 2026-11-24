import { useState } from "react";
import TextField from "@cloudsop/eview-ui/TextField";
import TextArea from "@cloudsop/eview-ui/TextArea";
import Spinner from "@cloudsop/eview-ui/Spinner";
import SelectPro from "@cloudsop/eview-ui/SelectPro";
import TreeSelect from "@cloudsop/eview-ui/TreeSelect";
import DatePicker from "@cloudsop/eview-ui/DatePicker";
import TimePicker from "@cloudsop/eview-ui/TimePicker";
import Checkbox from "@cloudsop/eview-ui/Checkbox";
import CheckboxGroup from "@cloudsop/eview-ui/CheckboxGroup";
import RadioGroup from "@cloudsop/eview-ui/RadioGroup";
import Toggle from "@cloudsop/eview-ui/Toggle";
import DragInput from "@cloudsop/eview-ui/DragInput";
import Rating from "@cloudsop/eview-ui/Rating";
import SelectCard from "@cloudsop/eview-ui/SelectCard";
import ColorPicker from "@cloudsop/eview-ui/ColorPicker";
import Button from "@cloudsop/eview-ui/Button";
import IPInput from "@cloudsop/eview-ui/IPInput";
import { SvgIcon } from "@/components/svg-icon";
import { useToastFn } from "@/components/app-toast";
import SectionBlock from "../../components/section-block/index.jsx";
import DemoBlock from "../../components/demo-block/index.jsx";
import "./index.css";

const { RangePicker } = DatePicker;

const REGION_OPTIONS = [
  {
    value: "华东", text: "华东",
    children: [
      { value: "上海", text: "上海" },
      { value: "杭州", text: "杭州" },
      { value: "苏州", text: "苏州" },
    ],
  },
  {
    value: "华北", text: "华北",
    children: [
      { value: "北京", text: "北京" },
      { value: "天津", text: "天津" },
    ],
  },
  {
    value: "华南", text: "华南",
    children: [
      { value: "深圳", text: "深圳" },
      { value: "广州", text: "广州" },
    ],
  },
];

const TREE_SELECT_DATA = [
  {
    text: "华东基地", id: "hd",
    children: [
      { text: "海上风电群", id: "hd-offshore" },
      { text: "分布式光伏群", id: "hd-pv" },
    ],
  },
  {
    text: "华北基地", id: "hb",
    children: [
      { text: "张家口风电群", id: "hb-wind" },
      { text: "承德光伏群", id: "hb-pv" },
    ],
  },
  {
    text: "华南基地", id: "hn",
    children: [
      { text: "储能集群", id: "hn-ess" },
      { text: "城市充电网", id: "hn-cp" },
    ],
  },
];

const VIEW_OPTIONS = [
  { text: "列表", value: "list" },
  { text: "卡片", value: "card" },
  { text: "图表", value: "chart" },
];

const THRESHOLD_MARKS = [0, 50, 100];

// TODO(eview-ui): antd Cascader 无对应，手写两级级联（见 handwrite-templates.md §2）
function AppCascader({ options, value = [], onChange }) {
  const [lv1, lv2] = value;
  const children = options.find((o) => o.value === lv1)?.children ?? [];
  return (
    <div style={{ display: "flex", gap: "8px", width: "100%" }}>
      <SelectPro
        style={{ flex: 1 }}
        options={options}
        value={lv1}
        onChange={(v) => onChange([v, undefined])}
      />
      {children.length > 0 && (
        <SelectPro
          style={{ flex: 1 }}
          options={children}
          value={lv2}
          onChange={(v) => onChange([lv1, v])}
        />
      )}
    </div>
  );
}

const initialForm = {
  name: "",
  code: "",
  type: undefined,
  ip: "192.168.1.10",
  port: 8080,
  threshold: 60,
  owner: undefined,
  desc: "",
  patrol: true,
};

export default function EntrySection() {
  const toast = useToastFn();
  const [numVal, setNumVal] = useState(20);
  const [region, setRegion] = useState([]);
  const [treeVal, setTreeVal] = useState("hd-offshore");
  const [macVal, setMacVal] = useState("00-1A-2B-3C-4D-5E");
  const [ip6Val, setIp6Val] = useState("2001:0db8:0000:0000:0000:0000:0000:0001");
  const [checkboxVals, setCheckboxVals] = useState(["email", "sms"]);
  const [radioVal, setRadioVal] = useState("mix");
  const [switchState, setSwitchState] = useState({ push: true, daily: false, drill: true });
  const [sliderVal, setSliderVal] = useState(45);
  const [rangeVal, setRangeVal] = useState([30, 70]);
  const [rateVal, setRateVal] = useState(3);
  const [view, setView] = useState("list");
  const [period, setPeriod] = useState("w");

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };
  const bindText = (key) => ({
    value: form[key],
    onChange: (value) => setField(key, value),
  });

  const handleSubmit = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "请输入设备名称";
    if (!form.code.trim()) errs.code = "请输入设备编码";
    if (!form.type) errs.type = "请选择设备类型";
    if (!form.ip) errs.ip = "请输入管理 IP 地址";
    if (form.port == null) errs.port = "请输入监控端口";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("请检查表单填写");
      return;
    }
    toast.success(`设备 ${form.name} 创建成功`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
  };

  return (
    <SectionBlock
      id="sec-entry"
      index="02"
      title="数据录入"
      description="输入、选择、开关、评分等录入组件，以及纯 H5 骨架 + 受控校验的表单示例。"
    >
      {toast.node}
      <DemoBlock title="Input 输入框" note="基本输入、搜索（suffix 放大镜）、密码与多行文本。">
        <div className="stage-col">
          <TextField placeholder="请输入设备名称" />
          <TextField placeholder="搜索名称、编码或 IP" />
          <TextField type="password" placeholder="请输入访问密码" autoComplete="off" />
          <TextField disabled value="GW-LINK-01（只读接入点）" />
          <TextArea rows={3} maxLength={120} placeholder="补充设备描述、巡检要求等信息" />
        </div>
      </DemoBlock>

      <DemoBlock title="DatePicker / TimePicker" note="日期、周 / 月 / 季 / 年粒度、日期时间、范围与时间选择，统一 24 小时制。">
        <div className="stage-col">
          <DatePicker style={{ width: "14rem" }} placeholder="选择日期" />
          <DatePicker style={{ width: "16.5rem" }} type="datetime" value="2026-11-11 08:30:00" />
          <RangePicker style={{ width: "22rem" }} />
          <TimePicker style={{ width: "12rem" }} format="hh:mm" time={[12, 8, 0]} />
          <div className="demo-row">
            <span className="row-label">粒度</span>
            <div className="picker-grid">
              <DatePicker type="week" placeholder="周" style={{ width: "100%" }} />
              <DatePicker type="month" placeholder="月" style={{ width: "100%" }} />
              {/* TODO(eview-ui): DatePicker 无 quarter 粒度，暂以 month 替代 */}
              <DatePicker type="month" placeholder="季度" style={{ width: "100%" }} />
              <DatePicker type="year" placeholder="年" style={{ width: "100%" }} />
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Select 选择器" note="单选、可搜索与多选（标签自动收起）。">
        <div className="stage-col">
          <SelectPro
            placeholder="选择设备类型"
            style={{ width: "100%" }}
            options={[
              { value: "wind", text: "风机" },
              { value: "pv", text: "光伏" },
              { value: "ess", text: "储能" },
              { value: "cp", text: "充电桩" },
            ]}
          />
          <SelectPro
            mode="singleSearch"
            placeholder="搜索部署基地"
            style={{ width: "100%" }}
            onInputChange={() => {}}
            options={[
              { value: "hd", text: "华东基地" },
              { value: "hb", text: "华北基地" },
              { value: "hn", text: "华南基地" },
              { value: "xn", text: "西南基地" },
            ]}
          />
          <SelectPro
            mode="multiple"
            placeholder="选择通知对象"
            style={{ width: "100%" }}
            options={[
              { value: "owner", text: "设备负责人" },
              { value: "duty", text: "值班工程师" },
              { value: "manager", text: "运维主管" },
              { value: "external", text: "外部专家" },
            ]}
          />
        </div>
      </DemoBlock>

      <DemoBlock title="Switch 开关" note="立即生效的开关设置；标签在行首，开关在行尾。">
        <div className="stage-col switch-lines">
          <div className="switch-line">
            <div>
              <p className="switch-title">告警实时推送</p>
              <p className="switch-desc">触发告警后立即推送给值班人员</p>
            </div>
            <Toggle toggled={switchState.push} onToggle={(v) => setSwitchState((s) => ({ ...s, push: v }))} />
          </div>
          <div className="switch-line">
            <div>
              <p className="switch-title">自动生成日报</p>
              <p className="switch-desc">每日 09:00 汇总前 24 小时运行数据</p>
            </div>
            <Toggle toggled={switchState.daily} onToggle={(v) => setSwitchState((s) => ({ ...s, daily: v }))} />
          </div>
          <div className="switch-line">
            <div>
              <p className="switch-title">演练模式（锁定）</p>
              <p className="switch-desc">变更窗口内禁止修改</p>
            </div>
            <Toggle toggled disabled />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="TreeSelect 树选择" note="从分区树中选择归属节点，默认展开首层。">
        <div className="stage-col">
          <TreeSelect
            style={{ width: "100%" }}
            treeProps={{
              data: TREE_SELECT_DATA,
              expandAll: true,
              enableMultiSelect: false,
              selectedKeys: [treeVal],
              onSelect: (keys) => setTreeVal(keys[0]),
            }}
            selectBoxProps={{ placeholder: "选择所属分区" }}
          />
          <span className="entry-hint">当前分区：{treeVal}</span>
        </div>
      </DemoBlock>

      <DemoBlock title="Cascader 级联选择" note="包裹形态：Input 作为触发器，onChange 回填选中标签。">
        <div className="stage-col">
          <AppCascader options={REGION_OPTIONS} value={region} onChange={(v) => setRegion(v)} />
          <span className="entry-hint">
            当前区域：{region.filter(Boolean).join(" / ") || "未选择"}
          </span>
        </div>
      </DemoBlock>

      <DemoBlock title="InputNumber 计数器" note="spinner 形态，支持边界钳制、步长与精度；宽度使用固定 rem。">
        <div className="stage-col">
          <Spinner
            min={1}
            max={100}
            value={numVal}
            onChange={(v) => setNumVal(v)}
            style={{ width: "8rem" }}
          />
          <Spinner value={42} disabled style={{ width: "8rem" }} />
          <div className="demo-row">
            <span className="row-label">步长</span>
            <Spinner
              min={0}
              step={0.5}
              precision={1}
              value={2.5}
              style={{ width: "8rem" }}
            />
            <span className="entry-hint">0.5 步进 · 1 位小数</span>
          </div>
          <span className="entry-hint">告警阈值：{numVal ?? "--"} %</span>
        </div>
      </DemoBlock>

      <DemoBlock title="IpInput 地址输入" note="IPv4 / IPv6 / MAC 分段输入，失焦自动归一化与钳制。">
        <div className="stage-col">
          <IPInput value={form.ip} onChange={(v) => setField("ip", v)} />
          <IPInput type="v6" value={ip6Val} onChange={setIp6Val} style={{ width: "100%" }} />
          <IPInput type="mac" value={macVal} onChange={setMacVal} />
          <span className="entry-hint">IPv4：{form.ip || "未填写"} · IPv6：{ip6Val} · MAC：{macVal}</span>
        </div>
      </DemoBlock>

      <DemoBlock title="Checkbox 复选框" note="独立确认与多选组两种用法。">
        <div className="stage-col">
          <Checkbox label="记住筛选偏好" checked />
          <CheckboxGroup
            data={[
              { value: "inbox", text: "站内信" },
              { value: "email", text: "邮件" },
              { value: "sms", text: "短信" },
              { value: "call", text: "电话" },
            ]}
            value={checkboxVals}
            onChange={(v) => setCheckboxVals(v)}
          />
          <span className="entry-hint">通知渠道：{checkboxVals.join(" / ") || "无"}</span>
        </div>
      </DemoBlock>

      <DemoBlock title="Radio 单选框" note="少量互斥选项；按钮形态改用 Segmented。">
        <div className="stage-col">
          <div className="demo-row">
            <span className="row-label">部署</span>
            <RadioGroup
              data={[
                { value: "center", text: "集中式" },
                { value: "edge", text: "边缘计算" },
                { value: "mix", text: "混合部署" },
                { value: "private", text: "私有化（暂停）", disabled: true },
              ]}
              value={radioVal}
              onChange={(v) => setRadioVal(v)}
            />
          </div>
          <div className="demo-row">
            <span className="row-label">级别</span>
            <RadioGroup
              data={[
                { value: "notice", text: "提示" },
                { value: "major", text: "重要" },
                { value: "urgent", text: "紧急" },
              ]}
              value="notice"
            />
          </div>
          <span className="entry-hint">部署方式：{radioVal}</span>
        </div>
      </DemoBlock>

      <DemoBlock title="Slider / Rate" note="滑动输入条与星级评分，支持刻度、范围与半星。">
        <div className="stage-col slider-box">
          <div>
            <p className="switch-title">采集频率（{sliderVal}%）</p>
            <DragInput markIndexes={THRESHOLD_MARKS} value={[sliderVal]} onChange={(v) => setSliderVal(v[0])} />
          </div>
          <div>
            <p className="switch-title">带宽限额</p>
            <DragInput type="range" markIndexes={THRESHOLD_MARKS} value={rangeVal} onChange={(v) => setRangeVal(v)} />
          </div>
          <div className="demo-row">
            <span className="row-label">评分</span>
            <Rating starCount={5} value={rateVal} onClick={(_e, value) => setRateVal(value)} />
            <Rating starCount={5} half value={3.5} />
            <Rating starCount={5} disabled value={4.5} />
            <span className="entry-hint">{rateVal} 星</span>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Segmented / ColorPicker" note="少量互斥视图切换与颜色选择。">
        <div className="stage-col">
          <SelectCard data={VIEW_OPTIONS} value={view} onChange={(v) => setView(v)} />
          <SelectCard
            style={{ width: "100%" }}
            data={[
              { text: "按日", value: "d" },
              { text: "按周", value: "w" },
              { text: "按月", value: "m" },
            ]}
            value={period}
            onChange={(v) => setPeriod(v)}
          />
          <div className="demo-row">
            <ColorPicker value="#0067D1" onColorChange={() => {}} />
            <ColorPicker value="#09AA71" disabled />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock
        spanFull
        title="Form 表单 · H5 骨架"
        note="纯 form / label / div 骨架 + eview-ui 受控控件；必填星号与校验文案绝对定位，不扰动布局。"
      >
        <form className="h5-form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
          <div className="field">
            <label className="field-label required" htmlFor="f-name">设备名称</label>
            <TextField id="f-name" placeholder="如：FW-1024" {...bindText("name")} />
            {errors.name && <div className="field-error">{errors.name}</div>}
          </div>
          <div className="field">
            <label className="field-label required" htmlFor="f-code">设备编码</label>
            <TextField id="f-code" placeholder="如：GW-0007" {...bindText("code")} />
            {errors.code && <div className="field-error">{errors.code}</div>}
          </div>
          <div className="field">
            <label className="field-label required">设备类型</label>
            <SelectPro
              placeholder="选择设备类型"
              style={{ width: "100%" }}
              value={form.type}
              onChange={(v) => setField("type", v)}
              options={[
                { value: "风机", text: "风机" },
                { value: "光伏", text: "光伏" },
                { value: "储能", text: "储能" },
                { value: "充电桩", text: "充电桩" },
              ]}
            />
            {errors.type && <div className="field-error">{errors.type}</div>}
          </div>
          <div className="field">
            <label className="field-label required" htmlFor="f-ip">管理 IP</label>
            <IPInput id="f-ip" value={form.ip} onChange={(v) => setField("ip", v)} />
            {errors.ip && <div className="field-error">{errors.ip}</div>}
          </div>
          <div className="field">
            <label className="field-label" htmlFor="f-port">监控端口</label>
            <Spinner
              id="f-port"
              min={1}
              max={65535}
              value={form.port}
              onChange={(v) => setField("port", v)}
              style={{ width: "8rem" }}
            />
            {errors.port && <div className="field-error">{errors.port}</div>}
          </div>
          <div className="field">
            <label className="field-label">负责人</label>
            <SelectPro
              placeholder="选择负责人"
              style={{ width: "100%" }}
              value={form.owner}
              onChange={(v) => setField("owner", v)}
              options={[
                { value: "陈曦", text: "陈曦" },
                { value: "林悦", text: "林悦" },
                { value: "赵启明", text: "赵启明" },
                { value: "周天宇", text: "周天宇" },
              ]}
            />
          </div>
          <div className="field field-wide">
            <label className="field-label">告警阈值（{form.threshold}%）</label>
            <DragInput markIndexes={THRESHOLD_MARKS} value={[form.threshold]} onChange={(v) => setField("threshold", v[0])} />
          </div>
          <div className="field field-wide">
            <label className="field-label" htmlFor="f-desc">设备描述</label>
            <TextArea id="f-desc" rows={2} maxLength={100} placeholder="选填" value={form.desc} onChange={(value) => setField("desc", value)} />
          </div>
          <div className="field field-wide field-inline">
            <div>
              <p className="switch-title">启用自动巡检</p>
              <p className="switch-desc">每周日凌晨自动执行健康检查</p>
            </div>
            <Toggle toggled={form.patrol} onToggle={(v) => setField("patrol", v)} />
          </div>
          <div className="form-actions">
            <Button text="重置" onClick={handleReset} />
            <Button status="primary" text="创建设备" onClick={handleSubmit} />
          </div>
        </form>
      </DemoBlock>
    </SectionBlock>
  );
}
