// 当前环掘进参数卡（带偏离度进度条，>80% 警示底色）
import SimpleProgress from "../simple-progress/index.jsx";
import "./index.css";

export default function ParamCard({ name, icon, value, unit, limit, deviation }) {
  const warn = deviation > 80;
  return (
    <div className={`param-card${warn ? " is-warn" : ""}`}>
      <div className="param-head">
        <span className="param-name">
          {icon}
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
        <SimpleProgress
          percent={deviation}
          size="small"
          status={warn ? "exception" : "normal"}
          format={(p) => `${p}%`}
        />
      </div>
    </div>
  );
}
