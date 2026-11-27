// 状态标签 — 统一映射 antd Tag preset 语义色(通过=success 警告=warning 失败=error)
import Tag from "@/shared/Tag";
import { CHECK_RESULT, RULE_LEVEL, REPORT_STATUS, SIGN_STATUS } from "../../constants/status.js";
import "./index.css";

const MAPS = {
  result: CHECK_RESULT,
  level: RULE_LEVEL,
  report: REPORT_STATUS,
  sign: SIGN_STATUS,
};

export default function StatusTag({ type = "result", status }) {
  const map = MAPS[type] || MAPS.result;
  const conf = map[status];
  if (!conf) return <span className="status-tag-dash">—</span>;
  return <Tag color={conf.color}>{conf.label}</Tag>;
}
