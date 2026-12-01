// 当前环掘进参数卡（带偏离度进度条，>80% 警示底色）
import ProgressBar from "@cloudsop/eview-ui/ProgressBar";
import { SvgIcon } from "@/shared/SvgIcon";
import "./index.css";

export default function ParamCard({ name, icon, value, unit, limit, deviation }) {
  const warn = deviation > 80;
  return (
    <div className={`param-card${warn ? " is-warn" : ""}`}>
      <div className="param-head">
        <span className="param-name">
          <SvgIcon src={icon} size="0.875rem" />
          {name}
        </span>
        <span className="param-limit">上限 {limit}{unit}</span>
      </div>
      <div className="param-value">
        {value}
        <span className="param-unit">{unit}</span>
      </div>
      <div className="param-bar">
        <span className="param-bar-label">偏离度 {deviation}%</span>
        <ProgressBar
          current={deviation}
          format="percent"
          barStyle={warn ? { background: "var(--error, #d93026)" } : undefined}
        />
      </div>
    </div>
  );
}
