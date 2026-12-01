// 处置状态标签（待确认 / 已确认 / 已处置）
import Tag from "@cloudsop/eview-ui/Tag";
import { STATUS_MAP } from "../../constants/stream-meta.js";

export default function StatusTag({ status }) {
  const meta = STATUS_MAP[status];
  if (!meta) return null;
  return <Tag type="status" color={meta.color}>{meta.label}</Tag>;
}
