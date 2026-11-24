// Layer 2: 设备台账 mock —— 确定性生成 24 条，覆盖 5 种状态 / 4 种类型
const OWNERS = ["陈曦", "林悦", "赵启明", "周天宇", "吴岚", "郑北辰"];
const SITES = ["华北基地", "华东基地", "华南基地", "西南基地", "西北基地"];
const TYPE_LIST = ["风机", "光伏", "储能", "充电桩"];
const STATUS_LIST = ["运行中", "待机", "告警", "离线", "维护"];
const TYPE_PREFIX = { 风机: "FW", 光伏: "PV", 储能: "ESS", 充电桩: "CP" };

const pad = (n, len = 2) => String(n).padStart(len, "0");

export const DEVICE_STATUS_MAP = {
  运行中: { color: "success" },
  待机: { color: "primary" },
  告警: { color: "danger" },
  离线: { color: "default" },
  维护: { color: "warning" },
};

// eview-ui Tag color 仅 status/dot 型生效，枚举 default/primary/success/warning/danger/caution + hex
export const DEVICE_TYPE_COLOR = { 风机: "#1677FF", 光伏: "#52C41A", 储能: "#722ED1", 充电桩: "#FA8C16" };

export const DEVICE_LIST = Array.from({ length: 24 }, (_, i) => {
  const type = TYPE_LIST[i % 4];
  const status = STATUS_LIST[(i * 5 + Math.floor(i / 4)) % 5];
  return {
    key: `GW-${pad(i + 1, 4)}`,
    name: `${TYPE_PREFIX[type]}-${1001 + i * 3}`,
    code: `GW-${pad(i + 1, 4)}`,
    type,
    status,
    site: SITES[i % 5],
    capacity: Number((28 + ((i * 13) % 80) + (i % 3) * 0.5).toFixed(1)),
    health: 68 + ((i * 17) % 32),
    owner: OWNERS[i % 6],
    updatedAt: `2026-11-${pad(1 + ((i * 3) % 10))} ${pad((i * 5) % 24)}:${pad((i * 17) % 60)}:00`,
    desc: `${type}设备，部署于${SITES[i % 5]}，接入组件示例集群，支持远程巡检与固件升级。`,
  };
});
