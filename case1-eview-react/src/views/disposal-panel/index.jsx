// 区块⑦ 处置面板：措施单选 / 责任人 / 预计完成时间 / 备注 / 升级开关 / 提交（校验 → 确认弹窗 → 结果提示条）
import { useState, useEffect } from "react";
import { IconPlusIcPublicCheckmark, IconPlusIcPublicHand, IconPlusIcPublicWrench } from '@hui/icon-plus';
import RadioGroup from "@nce/eview-react/RadioGroup";
import Select from "@/shared/Select";
import DatePicker from "@/shared/DatePicker";
import TextArea from "@/shared/TextArea";
import Toggle from "@nce/eview-react/Toggle";
import Button from "@nce/eview-react/Button";
import Dialog from "@nce/eview-react/Dialog";
import DivMessage from "@nce/eview-react/DivMessage";
import dayjs from "dayjs";
import SectionCard from "../../components/section-card/index.jsx";
import { MEASURE_OPTIONS, OWNER_OPTIONS } from "../../constants/stream-meta.jsx";
import "./index.css";

const EMPTY_FORM = { measure: null, owner: null, eta: null, remark: "", escalate: false };

export default function DisposalPanel({ stream }) {
  const event = stream.selectedEvent;
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });
  const isTarget = event && stream.dispatchTargetId === event.eventId;

  useEffect(() => {
    setForm(EMPTY_FORM);
    setErrors({});
  }, [event ? event.eventId : null]);

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const trySubmit = () => {
    if (!event) return;
    const errs = {};
    if (!form.measure) errs.measure = "请选择处置措施";
    if (!form.owner) errs.owner = "请选择责任人";
    if (!form.eta) errs.eta = "请选择预计完成时间";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setConfirmOpen(true);
  };

  const doSubmit = () => {
    setConfirmOpen(false);
    stream.submitDisposal(event.eventId, {
      measure: form.measure,
      owner: form.owner,
      eta: form.eta.format("YYYY-MM-DD HH:mm"),
      remark: form.remark,
      escalate: form.escalate,
    });
    notify("success", "处置已提交，事件状态更新为「已处置」");
  };

  const ownerOptions = OWNER_OPTIONS.map((o) => ({ value: o, text: o }));
  const measureData = MEASURE_OPTIONS.map((m) => ({ text: m, value: m }));
  const disposed = event && event.disposalStatus === "disposed";

  return (
    <SectionCard
      title="处置面板"
      icon={<IconPlusIcPublicWrench iconSize="1rem" iconColor={['currentcolor']} />}
      className={`disposal-panel${isTarget ? " is-target" : ""}`}
      extra={event ? <span className="dp-extra">{event.eventId}</span> : null}
    >
      {stream.resultBanner ? (
        <div className="dp-result">
          <IconPlusIcPublicCheckmark iconSize="0.875rem" iconColor={['currentcolor']} />
          <span className="dp-result-text">{stream.resultBanner.text}</span>
          <a onClick={stream.clearResultBanner}>知道了</a>
        </div>
      ) : null}

      {!event ? (
        <div className="panel-hint">
          <IconPlusIcPublicHand iconSize="1.5rem" iconColor={['currentcolor']} />
          <p>未选中事件</p>
          <span>从左侧事件流选中事件后可在此填写处置措施；点击事件卡上的「派单」按钮可快速定位到此面板。</span>
        </div>
      ) : (
        <form className="dp-form" onSubmit={(e) => e.preventDefault()}>
          <div className="dp-row">
            <label className="form-label required" htmlFor="dp-measure">
              处置措施
            </label>
            <div className="dp-field">
              <RadioGroup
                className="dp-radio-list"
                data={measureData}
                value={form.measure}
                isControlled
                onChange={(a, b) => {
                  const next = a === form.measure ? b : a;
                  setField("measure", next);
                }}
              />
              {errors.measure ? <div className="form-error">{errors.measure}</div> : null}
            </div>
          </div>

          <div className="dp-row">
            <label className="form-label required" htmlFor="dp-owner">
              责任人
            </label>
            <div className="dp-field">
              <Select
                id="dp-owner"
                style={{ width: "100%" }}
                defaultLabel="请选择责任人"
                options={ownerOptions}
                value={form.owner}
                onChange={(v) => setField("owner", v)}
              />
              {errors.owner ? <div className="form-error">{errors.owner}</div> : null}
            </div>
          </div>

          <div className="dp-row">
            <label className="form-label required" htmlFor="dp-eta">
              预计完成时间
            </label>
            <div className="dp-field">
              <DatePicker
                id="dp-eta"
                style={{ width: "100%" }}
                type="datetime"
                format="yyyy-MM-dd HH:mm"
                timeEmbedded
                placeholder="选择预计完成时间"
                value={form.eta ? form.eta.toDate() : undefined}
                onChange={(dateString, date) => {
                  if (date) setField("eta", dayjs(date));
                }}
              />
              {errors.eta ? <div className="form-error">{errors.eta}</div> : null}
            </div>
          </div>

          <div className="dp-row">
            <label className="form-label" htmlFor="dp-remark">
              备注
            </label>
            <div className="dp-field">
              <TextArea
                id="dp-remark"
                rows={3}
                maxLength={120}
                value={form.remark}
                onChange={(targetValue) => setField("remark", targetValue)}
                placeholder="补充处置依据、现场情况（选填）"
              />
            </div>
          </div>

          <div className="dp-row dp-switch-row">
            <div className="dp-switch-text">
              <label className="form-label">升级为风险事件</label>
              <span className="dp-switch-hint">开启后将在顶部指标条新增「风险事件」标签</span>
            </div>
            <Toggle data={[false, true]} toggled={form.escalate} onToggle={(v) => setField("escalate", v)} />
          </div>

          <div className="dp-actions">
            <Button status="primary" disabled={disposed} text={disposed ? "已处置完成" : "提交处置"} onClick={trySubmit} />
          </div>
        </form>
      )}

      <Dialog
        isOpen={confirmOpen}
        title="确认提交处置"
        onClose={() => setConfirmOpen(false)}
        buttons={[
          { text: "返回修改", onClick: () => setConfirmOpen(false) },
          { text: "确认提交", status: "primary", onClick: doSubmit },
        ]}
      >
        <div className="dp-confirm">
          <p className="dp-confirm-lead">
            即将对事件 <b>{event ? event.eventId : ""}</b> 提交以下处置：
          </p>
          <div className="dp-confirm-grid">
            <span>处置措施</span>
            <b>{form.measure || "—"}</b>
            <span>责任人</span>
            <b>{form.owner || "—"}</b>
            <span>预计完成</span>
            <b>{form.eta ? form.eta.format("YYYY-MM-DD HH:mm") : "—"}</b>
            <span>升级风险</span>
            <b>{form.escalate ? "是 · 将新增风险事件标签" : "否"}</b>
          </div>
        </div>
      </Dialog>
      {notice ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage
            key={notice.key}
            display
            type={notice.type}
            text={notice.text}
            onClose={() => setNotice(null)}
          />
        </div>
      ) : null}
    </SectionCard>
  );
}
