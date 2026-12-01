// 区块③ 吸顶流控制条：实时滚动开关 / 级别切换 / 类型多选 / 日期范围 / 时段范围 / 环号范围 / 导出 / 清空筛选
import { useState } from "react";
import Toggle from "@cloudsop/eview-ui/Toggle";
import SelectCard from "@cloudsop/eview-ui/SelectCard";
import CheckboxGroup from "@cloudsop/eview-ui/CheckboxGroup";
import DatePicker from "@cloudsop/eview-ui/DatePicker";
import TimePicker from "@cloudsop/eview-ui/TimePicker";
import SelectPro from "@cloudsop/eview-ui/SelectPro";
import Button from "@cloudsop/eview-ui/Button";
import DivMessage from "@cloudsop/eview-ui/DivMessage";
import { SvgIcon, useIcon } from "@/shared/SvgIcon";
import { LEVEL_SEGMENT_OPTIONS, RING_RANGE_OPTIONS, TYPE_MAP } from "../../constants/stream-meta.js";
import "./index.css";

const { RangePicker } = DatePicker;

export default function StreamControl({ stream }) {
  const { filters, live, streamTotal } = stream;
  const [toast, setToast] = useState(null);
  const typeOptions = Object.keys(TYPE_MAP).map((key) => ({ text: TYPE_MAP[key].label, value: key }));

  const downloadIcon = useIcon("download", { size: "0.875rem" });
  const clearIcon = useIcon("rotate-ccw", { size: "0.875rem" });

  const showToast = (type, text) => {
    setToast({ type, text, id: Date.now() });
  };

  const handleExport = () => {
    const count = stream.visibleEvents.length;
    if (count === 0) {
      showToast("warn", "当前筛选条件下没有可导出的事件");
      return;
    }
    showToast("success", `已创建导出任务：按当前筛选导出 ${count} 条事件（CSV）`);
  };

  return (
    <div className="stream-control">
      {toast ? (
        <DivMessage
          key={toast.id}
          display
          type={toast.type}
          text={toast.text}
          disposeTimeOut={3000}
          onClose={() => setToast(null)}
        />
      ) : null}
      <div className="sc-live">
        <span className={`sc-live-indicator${live ? " is-on" : ""}`} />
        <span className="sc-live-text">实时滚动</span>
        <Toggle toggled={live} onToggle={stream.toggleLive} />
      </div>

      <SelectCard
        value={filters.level}
        data={LEVEL_SEGMENT_OPTIONS}
        onChange={(value) => stream.updateFilter({ level: value })}
      />

      <div className="sc-types">
        <span className="sc-field-label">类型</span>
        <CheckboxGroup
          data={typeOptions}
          value={filters.types}
          onChange={(values) => stream.updateFilter({ types: values })}
        />
      </div>

      <RangePicker
        placeholder={["开始日期", "结束日期"]}
        value={filters.dateRange}
        onChange={(dates) => stream.updateFilter({ dateRange: dates || null })}
      />

      <div className="sc-time">
        <TimePicker
          format="hh:mm"
          placeholder="起始时刻"
          time={filters.timeStart}
          onChange={(t) => stream.updateFilter({ timeStart: t || null })}
        />
        <span className="sc-time-sep">至</span>
        <TimePicker
          format="hh:mm"
          placeholder="结束时刻"
          time={filters.timeEnd}
          onChange={(t) => stream.updateFilter({ timeEnd: t || null })}
        />
      </div>

      <SelectPro
        style={{ width: "8.5rem" }}
        value={filters.ringRange}
        options={RING_RANGE_OPTIONS}
        onChange={(value) => stream.updateFilter({ ringRange: value })}
      />

      <div className="sc-spacer" />

      <span className="sc-count">{live ? `实时 ${streamTotal} 条` : `共 ${streamTotal} 条`}</span>

      <Button size="small" text="导出" leftIcon={downloadIcon} onClick={handleExport} />
      <Button size="small" text="清空筛选" leftIcon={clearIcon} onClick={stream.clearFilters} />
    </div>
  );
}
