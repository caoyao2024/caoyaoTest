// ⑧ 第 5 页-附注与说明:折叠面板 4 组(可多组展开) + 复核意见文本域 + 复核人下拉 + 同意报送开关
// 表单为纯 H5 骨架(标签居上,间距 0.5rem),不使用 antd Form。
import { useState } from "react";
import TextArea from "@/shared/TextArea";
import Select from "@/shared/Select";
import Toggle from "@nce/eview-react/Toggle";
import Divider from "@nce/eview-react/Divider";
import DivMessage from "@nce/eview-react/DivMessage";
import { useApp } from "../../context.jsx";
import NotesAccordion from "../../components/notes-accordion/index.jsx";
import ResultTip from "../../components/result-tip/index.jsx";
import { STAFF } from "../../mock/reportMeta.js";
import "./index.css";

export default function ReportPageNotes({ dataset }) {
  const {
    agreeSubmit, setAgreeSubmit,
    reviewer, setReviewer,
    reviewComment, setReviewComment,
    submitted,
  } = useApp();

  const [toast, setToast] = useState(null);

  const handleAgreeChange = (checked) => {
    setAgreeSubmit(checked);
    if (checked) {
      setToast({ type: "success", text: "已同意报送，「锁定并报送」按钮已生效", key: Date.now() });
    } else {
      setToast({ type: "default", text: "已关闭同意报送，「锁定并报送」按钮将不可点击", key: Date.now() });
    }
  };

  return (
    <div className="report-notes">
      <div className="notes-left">
        <div className="section-head">
          <span className="section-title">附注与说明</span>
          <span className="section-sub">点击面板标题可展开/收起,支持多组同时展开</span>
        </div>
        <NotesAccordion groups={dataset.notes} />
      </div>

      <div className="notes-right section-block">
        <div className="section-head">
          <span className="section-title">复核确认</span>
          <span className="section-sub">复核通过后开启「同意报送」方可锁定报表</span>
        </div>

        <div className="review-form">
          <label className="form-label" htmlFor="review-comment">复核意见</label>
          <div className="form-field">
            <TextArea
              id="review-comment"
              value={reviewComment}
              onChange={(targetValue) => setReviewComment(targetValue)}
              rows={9}
              maxLength={400}
              disabled={submitted}
              placeholder="请填写复核意见,包括勾稽核对、差异处理与关注事项"
            />
          </div>

          <div className="review-form-item">
            <label className="form-label" htmlFor="reviewer">复核人</label>
            <div className="form-field">
              <Select
                id="reviewer"
                style={{ width: "100%" }}
                value={reviewer}
                disabled={submitted}
                onChange={(value) => setReviewer(value)}
                options={STAFF.reviewers.map((person) => ({
                  value: person.name,
                  text: `${person.name} · ${person.duty}`,
                }))}
              />
            </div>
          </div>
        </div>

        <Divider />

        {submitted ? (
          <ResultTip
            type="success"
            title="报表已锁定并完成报送"
            description={`复核人 ${reviewer} 已确认，分管行长 ${STAFF.approver.name} 已签批，报送状态可在时间线查看。`}
          />
        ) : (
          <div className="agree-row">
            <div className="agree-info">
              <span className="agree-title">同意报送</span>
              <span className="agree-desc">
                开启后顶部「锁定并报送」按钮方可点击;报送后报表数据与复核意见将一并锁定
              </span>
            </div>
            <Toggle toggled={agreeSubmit} onToggle={handleAgreeChange} />
          </div>
        )}
      </div>
      {toast ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage key={toast.key} display type={toast.type} text={toast.text} onClose={() => setToast(null)} />
        </div>
      ) : null}
    </div>
  );
}
