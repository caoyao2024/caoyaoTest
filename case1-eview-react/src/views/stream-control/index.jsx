// 区块③ 吸顶流控制条：实时滚动开关 / 级别切换 / 类型多选 / 日期范围 / 时段范围 / 环号范围 / 导出 / 清空筛选
import { useState } from "react";
import { IconPlusIcCarRotateRight, IconPlusIcPublicDownload } from '@hui/icon-plus';
import Toggle from "@nce/eview-react/Toggle";
import SelectCard from "@nce/eview-react/SelectCard";
import CheckboxGroup from "@nce/eview-react/CheckboxGroup";
import DatePicker from "@/shared/DatePicker";
import TimePicker from "@/shared/TimePicker";
import Select from "@/shared/Select";
import Button from "@nce/eview-react/Button";
import DivMessage from "@nce/eview-react/DivMessage";
import dayjs from "dayjs";
import { LEVEL_SEGMENT_OPTIONS, RING_RANGE_OPTIONS, TYPE_MAP } from "../../constants/stream-meta.jsx";
import "./index.css";

export default function StreamControl({ stream }) {
  const { filters, live, streamTotal } = stream;
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });
  const typeData = Object.keys(TYPE_MAP).map((key) => ({ text: TYPE_MAP[key].label, value: key }));
  const levelData = LEVEL_SEGMENT_OPTIONS.map((o) => ({ text: o.label, value: o.value }));
  const ringRangeOptions = RING_RANGE_OPTIONS.map((o) => ({ text: o.label, value: o.value }));

  const handleExport = () => {
    const count = stream.visibleEvents.length;
    if (count === 0) {
      notify("warn", "当前筛选条件下没有可导出的事件");
      return;
    }
    notify("success", `已创建导出任务：按当前筛选导出 ${count} 条事件（CSV）`);
  };

  return (
    <div className="stream-control">
      <div className="sc-live">
        <span className={`sc-live-indicator${live ? " is-on" : ""}`} />
        <span className="sc-live-text">实时滚动</span>
        <Toggle data={[false, true]} toggled={live} onToggle={stream.toggleLive} />
      </div>

      <SelectCard
        value={filters.level}
        data={levelData}
        onChange={(value) => stream.updateFilter({ level: value })}
      />

      <div className="sc-types">
        <span className="sc-field-label">类型</span>
        <CheckboxGroup
          data={typeData}
          value={filters.types}
          onChange={(value) => stream.updateFilter({ types: value })}
        />
      </div>

      <DatePicker
        size="small"
        type="date"
        range={filters.dateRange ? filters.dateRange.map((d) => (d ? d.toDate() : null)) : []}
        onChange={(dateString, date, target) => {
          if (!date) return;
          if (target === "from") {
            const to = filters.dateRange?.[1] || dayjs();
            stream.updateFilter({ dateRange: [dayjs(date), to] });
          } else if (target === "to") {
            const from = filters.dateRange?.[0] || dayjs();
            stream.updateFilter({ dateRange: [from, dayjs(date)] });
          }
        }}
        onCancelClick={() => {}}
      />

      <div className="sc-time">
        <TimePicker
          size="small"
          format="hh:mm"
          label="起始时刻"
          supportEmptyTime
          time={filters.timeStart ? [filters.timeStart.hour(), filters.timeStart.minute()] : []}
          onChange={(time) => {
            if (!time || time.length === 0) {
              stream.updateFilter({ timeStart: null });
            } else {
              const h = parseInt(time[0], 10);
              const m = parseInt(time[1], 10);
              stream.updateFilter({ timeStart: dayjs().hour(h).minute(m).second(0) });
            }
          }}
        />
        <span className="sc-time-sep">至</span>
        <TimePicker
          size="small"
          format="hh:mm"
          label="结束时刻"
          supportEmptyTime
          time={filters.timeEnd ? [filters.timeEnd.hour(), filters.timeEnd.minute()] : []}
          onChange={(time) => {
            if (!time || time.length === 0) {
              stream.updateFilter({ timeEnd: null });
            } else {
              const h = parseInt(time[0], 10);
              const m = parseInt(time[1], 10);
              stream.updateFilter({ timeEnd: dayjs().hour(h).minute(m).second(0) });
            }
          }}
        />
      </div>

      <Select
        size="small"
        style={{ width: "8.5rem" }}
        value={filters.ringRange}
        options={ringRangeOptions}
        onChange={(value) => stream.updateFilter({ ringRange: value })}
      />

      <div className="sc-spacer" />

      <span className="sc-count">{live ? `实时 ${streamTotal} 条` : `共 ${streamTotal} 条`}</span>

      <Button size="small" leftIcon={<IconPlusIcPublicDownload iconSize="0.875rem" iconColor={['currentcolor']} />} text="导出" onClick={handleExport} />
      <Button size="small" leftIcon={<IconPlusIcCarRotateRight iconSize="0.875rem" iconColor={['currentcolor']} />} text="清空筛选" onClick={stream.clearFilters} />
      {notice ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage
            key={notice.key}
            display
            type={notice.type}
            text={notice.text}
            onClose={() => setNotice(null)}
          />
        </div>
      ) : null}
    </div>
  );
}
