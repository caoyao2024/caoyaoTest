// 事件级别标签（紧急=error / 重要=warning / 一般=info）
import Tag from "@cloudsop/eview-ui/Tag";
import { LEVEL_MAP } from "../../constants/stream-meta.js";

export default function LevelTag({ level }) {
  const meta = LEVEL_MAP[level];
  if (!meta) return null;
  return <Tag type="status" color={meta.color}>{meta.label}</Tag>;
}
