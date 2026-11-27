// 事件级别标签（紧急=error / 重要=warning / 一般=info）
import Tag from "@/shared/Tag";
import { LEVEL_MAP } from "../../constants/stream-meta.jsx";

export default function LevelTag({ level }) {
  const meta = LEVEL_MAP[level];
  if (!meta) return null;
  return <Tag color={meta.color}>{meta.label}</Tag>;
}
