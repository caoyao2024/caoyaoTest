// 主体舞台:居中单张「报表页卡」(固定宽度 1180px,A4 横向比例,一次只显示一页)
// 页卡左右两侧留白不放面板;页面不纵向滚动,内容在页卡内部滚动;无数据 → 空态。
import Empty from "@nce/eview-react/Empty";
import { useApp } from "../../context.jsx";
import PageHeader from "../page-header/index.jsx";
import PageFooter from "../page-footer/index.jsx";
import ReportPageCover from "../report-page-cover/index.jsx";
import ReportPageBalance from "../report-page-balance/index.jsx";
import ReportPageCapital from "../report-page-capital/index.jsx";
import ReportPageLiquidity from "../report-page-liquidity/index.jsx";
import ReportPageNotes from "../report-page-notes/index.jsx";
import { reportMetaOf, periodLabel } from "../../mock/reportMeta.js";
import "./index.css";

const PAGE_VIEWS = {
  1: ReportPageCover,
  2: ReportPageBalance,
  3: ReportPageCapital,
  4: ReportPageLiquidity,
  5: ReportPageNotes,
};

export default function ReportStage() {
  const { dataset, currentPage, periodCode, reportKey } = useApp();
  const PageView = PAGE_VIEWS[currentPage] || ReportPageCover;

  if (!dataset) {
    const report = reportMetaOf(reportKey);
    return (
      <div className="report-stage">
        <div className="page-card">
          <div className="page-empty">
            <Empty
              type="success"
              description={
                <>
                  <span className="page-empty-text">
                    {report ? `「${report.name}」` : "该报表"}在 {periodLabel(periodCode)} 尚未生成
                  </span>
                  <span className="page-empty-hint">
                    当前报告期仅「资本与流动性专项报表」完成编制；可在「数据补录」完成取数后生成，或切换报告期查看历史报表。
                  </span>
                </>
              }
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="report-stage">
      <div className="page-card">
        <PageHeader meta={dataset.meta} />
        {/* key 随页码/报告期变化 → 每次翻页重挂载,页内滚动位置复位 */}
        <div className="page-body" key={`${dataset.periodCode}-${currentPage}`}>
          <PageView dataset={dataset} />
        </div>
        <PageFooter currentPage={currentPage} />
      </div>
    </div>
  );
}
