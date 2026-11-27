// 结果提示条 — 兜底反馈条(success/warning/error/info 语义色,自绘 H5 实现)
import { IconPlusIcDigitalPowerDpCheck, IconPlusIcPublicAlert, IconPlusIcPublicClose, IconPlusIcIctX, IconPlusIcPublicInfo } from '@hui/icon-plus';
import "./index.css";

const TIP_META = {
  success: { icon: <IconPlusIcDigitalPowerDpCheck iconSize="1rem" iconColor={['currentcolor']} className="result-tip-icon" />, cls: "result-tip-success" },
  warning: { icon: <IconPlusIcPublicAlert iconSize="1rem" iconColor={['currentcolor']} className="result-tip-icon" />, cls: "result-tip-warning" },
  error: { icon: <IconPlusIcIctX iconSize="1rem" iconColor={['currentcolor']} className="result-tip-icon" />, cls: "result-tip-error" },
  info: { icon: <IconPlusIcPublicInfo iconSize="1rem" iconColor={['currentcolor']} className="result-tip-icon" />, cls: "result-tip-info" },
};

export default function ResultTip({ type = "info", title, description, onClose }) {
  const meta = TIP_META[type] || TIP_META.info;
  return (
    <div className={`result-tip ${meta.cls}`} role="status">
      {meta.icon}
      <div className="result-tip-body">
        <div className="result-tip-title">{title}</div>
        {description ? <div className="result-tip-desc">{description}</div> : null}
      </div>
      {onClose ? (
        <button type="button" className="result-tip-close" onClick={onClose} title="关闭提示">
          <IconPlusIcPublicClose iconSize="0.875rem" iconColor={['currentcolor']} />
        </button>
      ) : null}
    </div>
  );
}
