// ⑨ 页卡页脚:页码与总页数/三级签章状态标签(随审批进度变化)/版本号/打印说明
import Divider from "@nce/eview-react/Divider";
import { useApp } from "../../context.jsx";
import { STAFF } from "../../mock/reportMeta.js";
import StatusTag from "../../components/status-tag/index.jsx";
import "./index.css";

export default function PageFooter({ currentPage }) {
  const { dataset, submitted } = useApp();
  const meta = dataset ? dataset.meta : { version: "--" };

  return (
    <div className="page-footer">
      <div className="page-footer-left">
        <span className="footer-page">第 {currentPage} 页 / 共 5 页</span>
        <Divider type="vertical" />
        <span className="footer-version">版本 {meta.version}</span>
      </div>
      <div className="page-footer-signs">
        <span className="sign-item">
          <span className="sign-label">编制</span>
          <StatusTag type="sign" status="done" />
          <span className="sign-name">陈志远 等 {STAFF.compilers.length} 人</span>
        </span>
        <span className="sign-item">
          <span className="sign-label">复核</span>
          <StatusTag type="sign" status={submitted ? "done" : "doing"} />
          <span className="sign-name">{submitted ? "王建国 已确认" : "复核中"}</span>
        </span>
        <span className="sign-item">
          <span className="sign-label">签批</span>
          <StatusTag type="sign" status={submitted ? "done" : "todo"} />
          <span className="sign-name">{STAFF.approver.name}（{STAFF.approver.duty}）</span>
        </span>
      </div>
      <div className="page-footer-print">A4 横向打印 · 共 5 页（含签批页）· 双面打印后加盖骑缝章归档</div>
    </div>
  );
}
