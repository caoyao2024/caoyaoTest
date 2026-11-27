// ② 报送工具条(通栏固定):面包屑 / 报告期(按季度) / 报表切换 / 页码分页器(共 5 页) /
// 视图切换(报表页|校验清单) / 上一页·下一页 / 导出 PDF / 锁定并报送(确认弹窗)
import { useState } from "react";
import { IconPlusIcPublicDownload, IconPlusIcPublicLeftArrow, IconPlusIcPublicLocked, IconPlusIcPublicRightArrow } from '@hui/icon-plus';
import Crumbs from "@/shared/Crumbs";
import DatePicker from "@/shared/DatePicker";
import InputSelect from "@/shared/InputSelect";
import Paging from "@nce/eview-react/Paging";
import SelectCard from "@nce/eview-react/SelectCard";
import Button from "@nce/eview-react/Button";
import Divider from "@nce/eview-react/Divider";
import Dialog from "@nce/eview-react/Dialog";
import DivMessage from "@nce/eview-react/DivMessage";
import dayjs from "dayjs";
import { useApp } from "../../context.jsx";
import { REPORTS, periodLabel, periodToDate, reportMetaOf, STAFF } from "../../mock/reportMeta.js";
import { REPORT_PAGE_COUNT } from "../../constants/status.js";
import ResultTip from "../../components/result-tip/index.jsx";
import "./index.css";

export default function SubmitToolbar() {
  const {
    periodCode, setPeriodCode,
    reportKey, setReportKey,
    currentPage, setCurrentPage,
    viewMode, switchViewMode,
    agreeSubmit, submitted, setSubmitted,
    reviewer, reviewComment,
    dataset, failedCount,
  } = useApp();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const report = reportMetaOf(reportKey);

  const handlePeriodChange = (dateString, date) => {
    if (!date) return;
    const d = dayjs(date);
    const code = `${d.year()}Q${d.quarter()}`;
    setPeriodCode(code);
  };

  const handleReportChange = (key) => {
    setReportKey(key);
    const meta = reportMetaOf(key);
    if (key !== "CAPLIQ") {
      setToast({ type: "default", text: `「${meta.name}」在当前报告期尚未生成，已显示空态`, key: Date.now() });
    }
  };

  const handleExport = () => {
    setToast({ type: "default", text: "正在生成监管报表 PDF…", key: Date.now(), persistent: true });
    setTimeout(() => {
      setToast({ type: "success", text: "PDF 已生成，开始下载（演示）", key: Date.now() });
    }, 1200);
  };

  const warningCount = dataset
    ? dataset.validation.rules.filter((r) => r.result === "warning").length
    : 0;

  const handleConfirmSubmit = () => {
    setSubmitted(true);
    setConfirmOpen(false);
    setToast({ type: "success", text: "报表已锁定并完成报送，三级签章状态已更新", key: Date.now() });
  };

  return (
    <div className="submit-toolbar">
      <div className="toolbar-row toolbar-row-1">
        <Crumbs
          data={[
            { title: "监管报送" },
            { title: periodLabel(periodCode) },
            { title: report ? report.name : "报表" },
          ]}
        />
        <div className="toolbar-actions">
          <Button text="导出 PDF" leftIcon={<IconPlusIcPublicDownload iconSize="0.875rem" iconColor={['currentcolor']} />} onClick={handleExport} />
          <Button
            status="primary"
            text={submitted ? "已报送" : "锁定并报送"}
            leftIcon={<IconPlusIcPublicLocked iconSize="0.875rem" iconColor={['currentcolor']} />}
            disabled={!agreeSubmit || submitted}
            onClick={() => setConfirmOpen(true)}
          />
        </div>
      </div>

      <div className="toolbar-row toolbar-row-2">
        <DatePicker
          type="quarter"
          readOnly
          format="yyyy-QQ"
          value={periodToDate(periodCode) ? dayjs(periodToDate(periodCode)).toDate() : undefined}
          onChange={handlePeriodChange}
          placeholder="请选择季度"
        />
        <InputSelect
          className="toolbar-report-select"
          onlySelect={true}
          value={reportKey}
          onChange={(value) => handleReportChange(value)}
          options={REPORTS.map((r) => ({
            value: r.key,
            text: `${r.name}（${r.code}）`,
          }))}
        />
        <div className="toolbar-pager">
          <Button
            text="上一页"
            leftIcon={<IconPlusIcPublicLeftArrow iconSize="0.875rem" iconColor={['currentcolor']} />}
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          />
          <Paging
            recordCount={REPORT_PAGE_COUNT}
            pageSize={1}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
          />
          <Button
            text="下一页"
            rightIcon={<IconPlusIcPublicRightArrow iconSize="0.875rem" iconColor={['currentcolor']} />}
            disabled={currentPage >= REPORT_PAGE_COUNT}
            onClick={() => setCurrentPage(Math.min(REPORT_PAGE_COUNT, currentPage + 1))}
          />
        </div>
        <Divider type="vertical" className="toolbar-divider" />
        <div className="toolbar-view">
          <SelectCard
            value={viewMode}
            onChange={(value) => switchViewMode(value)}
            data={[
              { text: "报表页", value: "report" },
              { text: "校验清单", value: "checklist" },
            ]}
          />
        </div>
        <div className="toolbar-spacer" />
        <span className="toolbar-hint">
          报送时限：季度末后 10 日内（{STAFF.approver.name} 签批）
        </span>
      </div>

      <Dialog
        isOpen={confirmOpen}
        title="确认锁定并报送"
        onClose={() => setConfirmOpen(false)}
        buttons={[
          { text: "取消", onClick: () => setConfirmOpen(false) },
          { text: "锁定并报送", status: "primary", onClick: handleConfirmSubmit },
        ]}
      >
        <div className="submit-modal">
          <div className="submit-modal-rows">
            <div className="submit-modal-row">
              <span className="submit-modal-label">报告期</span>
              <span className="submit-modal-value">{periodLabel(periodCode)}</span>
            </div>
            <div className="submit-modal-row">
              <span className="submit-modal-label">报表</span>
              <span className="submit-modal-value">{report ? `${report.name}（${report.code}）` : "--"}</span>
            </div>
            <div className="submit-modal-row">
              <span className="submit-modal-label">复核人</span>
              <span className="submit-modal-value">{reviewer} · 计划财务部复核岗</span>
            </div>
            <div className="submit-modal-row">
              <span className="submit-modal-label">复核意见</span>
              <span className="submit-modal-value submit-modal-comment">
                {reviewComment ? `${reviewComment.slice(0, 60)}${reviewComment.length > 60 ? "…" : ""}` : "（未填写）"}
              </span>
            </div>
          </div>
          {failedCount > 0 ? (
            <ResultTip
              type="error"
              title={`当前仍有 ${failedCount} 项校验失败`}
              description="建议先在校验清单处理失败项并重新校验；确认继续将随差异说明一并报送。"
            />
          ) : warningCount > 0 ? (
            <ResultTip
              type="warning"
              title={`存在 ${warningCount} 项校验警告`}
              description="警告项不影响报送，相关说明将随附注一并提供。"
            />
          ) : (
            <ResultTip
              type="success"
              title="校验全部通过"
              description="数据勾稽关系平衡，可锁定并完成报送。"
            />
          )}
        </div>
      </Dialog>
      {toast ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage key={toast.key} display type={toast.type} text={toast.text} enableDisposeTimeOut={!toast.persistent} onClose={() => setToast(null)} />
        </div>
      ) : null}
    </div>
  );
}
