// ⑩ 校验清单抽屉:左侧分类 Menu + 规则表格 16 行(定位/说明操作) + 差异说明文本域 + 重新校验(确认弹窗)
// 视图切换(Segmented「校验清单」)与抽屉开合双向同步;「定位」切到对应报表页并高亮行。
import { useState } from "react";
import { IconPlusIcPublicChevronDown, IconPlusIcPublicDashboard, IconPlusIcIctClosedLoopShielded, IconPlusIcPublicListBullet, IconPlusIcPublicMessage, IconPlusIcPublicRefreshClockwise, IconPlusIcPublicTransverseRectangleTemplate, IconPlusIcPublicWeightscale } from '@hui/icon-plus';
import Drawer from "@nce/eview-react/Drawer";
import Dialog from "@nce/eview-react/Dialog";
import Table from "@/shared/Table";
import Accordion from "@/shared/Accordion";
import TextArea from "@/shared/TextArea";
import Tag from "@/shared/Tag";
import Button from "@nce/eview-react/Button";
import DropDown from "@nce/eview-react/DropDown";
import DivMessage from "@nce/eview-react/DivMessage";
import { useApp } from "../../context.jsx";
import StatusTag from "../../components/status-tag/index.jsx";
import ResultTip from "../../components/result-tip/index.jsx";
import { RULE_CATEGORIES } from "../../mock/validation.js";
import { periodLabel, reportMetaOf } from "../../mock/reportMeta.js";
import "./index.css";

const CATEGORY_ICONS = {
  全部规则: <IconPlusIcPublicListBullet iconSize="0.875rem" iconColor={['currentcolor']} />,
  勾稽核对: <IconPlusIcPublicWeightscale iconSize="0.875rem" iconColor={['currentcolor']} />,
  资本充足: <IconPlusIcIctClosedLoopShielded iconSize="0.875rem" iconColor={['currentcolor']} />,
  流动性: <IconPlusIcPublicTransverseRectangleTemplate iconSize="0.875rem" iconColor={['currentcolor']} />,
  数据一致性: <IconPlusIcPublicTransverseRectangleTemplate iconSize="0.875rem" iconColor={['currentcolor']} />,
  阈值监控: <IconPlusIcPublicDashboard iconSize="0.875rem" iconColor={['currentcolor']} />,
};


export default function ChecklistDrawer() {
  const {
    drawerOpen, switchViewMode,
    dataset, periodCode, reportKey,
    revalidated, setRevalidated,
    tipBar, setTipBar,
    locateRule,
  } = useApp();

  const [category, setCategory] = useState("全部规则");
  const [diffNote, setDiffNote] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const rules = dataset ? dataset.validation.rules : [];
  const filtered = category === "全部规则" ? rules : rules.filter((r) => r.category === category);
  const countOf = (cat) => (cat === "全部规则" ? rules.length : rules.filter((r) => r.category === cat).length);
  const resultCount = (result) => rules.filter((r) => r.result === result).length;

  const report = reportMetaOf(reportKey);

  const accordionData = RULE_CATEGORIES.map((cat) => ({
    value: cat,
    title: `${cat}（${countOf(cat)}）`,
    icon: CATEGORY_ICONS[cat],
  }));

  const columns = [
    { title: "编号", key: "ruleId", width: 70, allowSort: false },
    { title: "校验项", key: "item", className: "col-item", allowSort: false },
    {
      title: "结果", key: "result", width: 88, align: "center", allowSort: false,
      render: (value) => <StatusTag status={value} />,
    },
    { title: "差异值", key: "diff", width: 90, align: "right", allowSort: false,
      render: (value) => <span className="cell-num">{value}</span> },
    { title: "级别", key: "level", width: 76, align: "center", allowSort: false,
      render: (value) => <StatusTag type="level" status={value} /> },
    { title: "处理人", key: "handler", width: 88, allowSort: false },
    {
      title: "操作", key: "action", width: 88, align: "center", allowSort: false,
      render: (value, rowData, options, row) => (
        <DropDown
          data={[
            { value: "locate", text: "定位", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="0.875rem" iconColor={['currentcolor']} /> },
            { value: "explain", text: "说明", icon: <IconPlusIcPublicMessage iconSize="0.875rem" iconColor={['currentcolor']} /> },
          ]}
          trigger="click"
          position="right"
          popupDirection="bottom"
          onItemClick={(item) => handleAction(item.value, row?.rawData)}
        >
          <a className="row-action-link" onClick={(e) => e.preventDefault()}>
            操作
            <IconPlusIcPublicChevronDown iconSize="0.75rem" iconColor={['currentcolor']} className="row-action-arrow" />
          </a>
        </DropDown>
      ),
    },
  ];

  // 操作下拉(定位/说明):定位 → 切页高亮;说明 → 带入差异说明文本域
  const handleAction = (action, record) => {
    if (action === "locate") {
      if (record.locatePage) {
        locateRule(record);
        setToast({ type: "success", text: `已定位到第 ${record.locatePage} 页并高亮「${record.item}」相关行`, key: Date.now() });
      } else {
        setToast({ type: "default", text: `规则 ${record.ruleId} 为全局校验项,无对应报表行`, key: Date.now() });
      }
    } else {
      setDiffNote(`【${record.ruleId} · ${record.item}】${record.explanation}`);
      setToast({ type: "default", text: "差异说明已带入文本域,请补充处理意见", key: Date.now() });
    }
  };

  const handleRevalidate = () => {
    setRevalidated(true);
    setConfirmOpen(false);
    setTipBar({
      type: "success",
      title: "重新校验完成",
      description: "16 条规则执行完毕：通过 13 · 警告 3 · 失败 0。V02/V10 已按补录口径刷新，相关报表行状态同步更新，达到报送条件。",
    });
    setToast({ type: "success", text: "重新校验完成,失败项已清零", key: Date.now() });
  };

  return (
    <Drawer
      visible={drawerOpen}
      onClose={() => switchViewMode("report")}
      width="62rem"
      title={`校验清单 · ${report ? report.name : "报表"}（${periodLabel(periodCode)}）`}
    >
      <div className="checklist-body">
        {tipBar ? (
          <ResultTip
            type={tipBar.type}
            title={tipBar.title}
            description={tipBar.description}
            onClose={() => setTipBar(null)}
          />
        ) : null}

        <div className="checklist-summary">
          <span className="summary-item">
            <Tag color="success">通过 {resultCount("pass")}</Tag>
          </span>
          <span className="summary-item">
            <Tag color="warning">警告 {resultCount("warning")}</Tag>
          </span>
          <span className="summary-item">
            <Tag color="error">失败 {resultCount("fail")}</Tag>
          </span>
          <span className="summary-total">共 {rules.length} 条规则 · {category}</span>
        </div>

        <div className="checklist-layout">
          <div className="checklist-menu">
            <Accordion
              data={accordionData}
              selectedValue={category}
              onClick={(node) => setCategory(node.value)}
              hideTitleBar
              hideIcons
              enableExpand={false}
            />
          </div>

          <div className="checklist-main">
            <Table
              size="middle"
              className="rules-table"
              columns={columns}
              dataset={filtered}
              enablePagination
              enableAutoPaging
              enableZebraCrossing={false}
              width="unset"
              enableColumnCompareUpdate
            />

            <div className="diff-note">
              <label className="form-label" htmlFor="diff-note">差异说明</label>
              <TextArea
                id="diff-note"
                value={diffNote}
                onChange={(targetValue) => setDiffNote(targetValue)}
                rows={4}
                maxLength={600}
                placeholder="点击规则操作列的「说明」带入差异详情,并补充处理意见(如补录情况、调节表编号等)"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="checklist-footer">
        <span className="checklist-footer-hint">
          重新校验将按当前数据与补录口径复算全部规则,失败项清零后可锁定报送
        </span>
        <Button
          status="primary"
          text={revalidated ? "已重新校验" : "重新校验"}
          leftIcon={<IconPlusIcPublicRefreshClockwise iconSize="0.875rem" iconColor={['currentcolor']} />}
          disabled={revalidated}
          onClick={() => setConfirmOpen(true)}
        />
      </div>

      <Dialog
        isOpen={confirmOpen}
        title="确认重新校验"
        onClose={() => setConfirmOpen(false)}
        buttons={[
          { text: "取消", onClick: () => setConfirmOpen(false) },
          { text: "重新校验", status: "primary", onClick: handleRevalidate },
        ]}
      >
        <p className="revalidate-text">
          将基于当前报表数据重新执行全部 <b>16</b> 条校验规则,校验期间报表数据临时锁定。
          已补录调整的差异项(V02 贷款勾稽、V10 流动性缺口率)将按新口径复算。是否继续?
        </p>
      </Dialog>
      {toast ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage key={toast.key} display type={toast.type} text={toast.text} onClose={() => setToast(null)} />
        </div>
      ) : null}
    </Drawer>
  );
}
