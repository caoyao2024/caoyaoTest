import Chart from "@/shared/Chart";
import SectionBlock from "../../components/section-block/index.jsx";
import DemoBlock from "../../components/demo-block/index.jsx";
import {
  BAR_STATION_DATA, LINE_TREND_DATA, PIE_STATUS_DATA, HILL_RANK_DATA,
  JADEJUE_SHARE_DATA, RADAR_COMPARE_DATA, PROCESS_RANK_DATA, STACK_PROCESS_DATA,
} from "../../mock/chart.js";
import "./index.css";

const barOption = {
  data: BAR_STATION_DATA,
  xAxis: { data: "电站" },
  yAxisTitle: "月发电量 (MWh)",
  direction: "horizontal",
};

const lineOption = {
  data: LINE_TREND_DATA,
  xAxis: { data: "月份", name: "时间" },
  yAxisTitle: "有功功率 (MW)",
  smooth: true,
  area: true,
  markLine: { bottom: 260 },
};

const pieOption = {
  data: PIE_STATUS_DATA,
  title: { text: "设备状态", subtext: "共 126 台" },
  legendPosition: "bottomCenter",
};

const gaugeOption = {
  data: [{ value: 71, name: "集群利用率" }],
  min: 0,
  max: 100,
  splitNumber: 4,
  markLine: 88,
  pointer: true,
};

const hillOption = {
  data: HILL_RANK_DATA,
};

const jadejueOption = {
  data: JADEJUE_SHARE_DATA,
  title: { text: "装机占比", subtext: "单位: MW" },
};

const radarOption = {
  radarMax: 100,
  data: RADAR_COMPARE_DATA,
};

const processBarOption = {
  name: "ProcessBarChart",
  data: PROCESS_RANK_DATA,
  unit: "%",
};

const stackProcessOption = {
  name: "StackProcessBarChart",
  data: STACK_PROCESS_DATA,
};

export default function ChartSection() {
  return (
    <SectionBlock
      id="sec-chart"
      index="06"
      title="数据图表"
      description="HUICharts 全部 8 类图表：柱状、折线、饼图、仪表盘、山峰、玉玦、雷达与多组进度，主题亮暗自动跟随。"
    >
      <DemoBlock bare title="BarChart 柱状图" note="横向柱状图 — 站点月发电量对比。">
        <Chart name="BarChart" option={barOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="LineChart 折线图" note="平滑面积图 — 实际 / 计划功率趋势，含下限参考线。">
        <Chart name="LineChart" option={lineOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="PieChart 饼图" note="状态构成占比，图例居底，中心显示汇总。">
        <Chart name="PieChart" option={pieOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="GaugeChart 仪表盘" note="单值达成率展示，超阈值自动告警着色。">
        <Chart name="GaugeChart" option={gaugeOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="HillChart 山峰图" note="绝对值排名 — 各站点累计发电量。">
        <Chart name="HillChart" option={hillOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="JadeJueChart 玉玦图" note="占比排名 — 装机构成，中心标题汇总。">
        <Chart name="JadeJueChart" option={jadejueOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="RadarChart 雷达图" note="多维度横向对比（本期 vs 去年同期），图例内置。">
        <Chart name="RadarChart" option={radarOption} style={{ height: "17rem" }} />
      </DemoBlock>

      <DemoBlock bare title="ProcessChart 多组进度" note="两种变体：横向进度条（含单位）与堆叠进度条。">
        <Chart name="ProcessChart" option={processBarOption} style={{ height: "9rem" }} />
        <Chart name="ProcessChart" option={stackProcessOption} style={{ height: "8rem" }} />
      </DemoBlock>
    </SectionBlock>
  );
}
