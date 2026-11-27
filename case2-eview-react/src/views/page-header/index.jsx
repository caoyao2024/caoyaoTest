// ③ 页卡页眉:机构名称/报表名称与编码/报告期/币种与单位/报表状态标签/数据生成时间
import { useApp } from "../../context.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import "./index.css";

export default function PageHeader({ meta }) {
  // 报表状态随锁定报送状态变化:待复核 → 已报送
  const { submitted } = useApp();
  return (
    <div className="page-header">
      <div className="page-header-main">
        <div className="page-header-org">{meta.institutionName}</div>
        <div className="page-header-report">
          {meta.reportName}｜报表编码 {meta.reportCode}｜{meta.department} 编制
        </div>
      </div>
      <div className="page-header-meta">
        <div className="meta-cell">
          <span className="meta-label">报告期</span>
          <span className="meta-value">{meta.periodLabel}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-label">币种与单位</span>
          <span className="meta-value">{meta.currencyUnit}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-label">数据生成时间</span>
          <span className="meta-value">{meta.generatedAt}</span>
        </div>
      </div>
      <div className="page-header-status">
        <StatusTag type="report" status={submitted ? "submitted" : "pendingReview"} />
      </div>
    </div>
  );
}
