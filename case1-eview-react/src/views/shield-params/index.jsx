// 区块⑧ 盾构掘进参数：当前环 6 参数卡（偏离度进度条）+ 近 50 环推力扭矩柱线组合图 + 沉降达标率环形进度图
import Divider from "@nce/eview-react/Divider";
import { IconPlusIcIctHardIsk } from '@hui/icon-plus';
import Chart from "@nce/eview-react/Chart";
import SectionCard from "../../components/section-card/index.jsx";
import ParamCard from "../../components/param-card/index.jsx";
import { useApp } from "../../context.jsx";
import { SHIELD_PARAMS, RINGS_SERIES, COMPLIANCE, CURRENT_RING } from "../../mock/tunnel.jsx";
import "./index.css";

export default function ShieldParams() {
  const { isDark } = useApp();
  const chartBase = { a2ui: true, theme: isDark ? "hdesign-dark" : "hdesign-light" };
  const barLineOption = {
    ...chartBase,
    data: RINGS_SERIES,
    xAxis: { data: "环号", name: "环号" },
    yAxis: [
      { name: "总推力", dataName: ["总推力"], position: "left" },
      { name: "刀盘扭矩", dataName: ["刀盘扭矩"], position: "right" },
    ],
    lineOption: { dataName: ["刀盘扭矩"] },
    barOption: { dataName: ["总推力"] },
  };

  const complianceOption = {
    ...chartBase,
    data: [{ name: "地表沉降控制达标", value: COMPLIANCE.value }],
    max: 100,
    // 环体放大（外环半径 76px，直径 152px）+ 细线（barWidth 6px，默认 8px）
    position: { radius: 76 },
    barWidth: 6,
    // 关闭自适应字号，手动指定更小的主文本字号
    adaptive: false,
    title: {
      text: `${COMPLIANCE.value}%`,
      subtext: "达标率",
      itemGap: 4,
      textStyle: { fontSize: 18 },
      subtextStyle: { fontSize: 12 },
    },
  };

  return (
    <SectionCard
      title="盾构掘进参数"
      icon={<IconPlusIcIctHardIsk iconSize="1rem" iconColor={['currentcolor']} />}
      className="shield-params"
      extra={
        <span className="sp-extra">
          当前环 {CURRENT_RING} · 正常掘进
        </span>
      }
    >
      <div className="sp-grid">
        {SHIELD_PARAMS.map((p) => (
          <ParamCard key={p.key} name={p.name} icon={p.icon} value={p.value} unit={p.unit} limit={p.limit} deviation={p.deviation} />
        ))}
      </div>

      <Divider className="sp-divider" />

      <div className="sp-chart-block">
        <div className="sp-chart-title">近 50 环总推力与刀盘扭矩</div>
        <Chart name="BarLineChart" option={barLineOption} style={{ height: "16rem" }} />
      </div>

      <div className="sp-compliance">
        <div className="sp-compliance-chart">
          <Chart name="CircleProcessChart" option={complianceOption} style={{ height: "11.5rem", width: "14rem" }} />
        </div>
        <div className="sp-compliance-notes">
          <div className="sp-note-title">地表沉降控制达标率</div>
          <div className="sp-note-item">
            <span>累计测回</span>
            <b>{COMPLIANCE.total} 次</b>
          </div>
          <div className="sp-note-item">
            <span>达标测回</span>
            <b>{COMPLIANCE.pass} 次</b>
          </div>
          <div className="sp-note-item">
            <span>超限测回</span>
            <b>{COMPLIANCE.total - COMPLIANCE.pass} 次</b>
          </div>
          <div className="sp-note-item">
            <span>控制标准</span>
            <b>≤ 30mm</b>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
