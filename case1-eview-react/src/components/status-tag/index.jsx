// 处置状态标签（待确认 / 已确认 / 已处置）
import Tag from "@/shared/Tag";
import { STATUS_MAP } from "../../constants/stream-meta.jsx";

export default function StatusTag({ status }) {
  const meta = STATUS_MAP[status];
  if (!meta) return null;
  return <Tag color={meta.color}>{meta.label}</Tag>;
}
