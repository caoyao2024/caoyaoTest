// src/utils/dayjsQuarter.js — dayjs 季度能力补丁
// dayjs UMD 核心包不含 quarterOfYear 插件;antd UMD 的季度面板为「月度实现」(以 getMonth 推导季度),
// 仅缺 Q 格式 token 与 quarter 单位运算。此处补齐:
//   1. Q / Qo 格式化 token(如 "YYYY年[Q]Q" → "2026年Q3")
//   2. quarter() 读取/设置、startOf/endOf/add 对 quarter 单位的支持
// 供 DatePicker(picker="quarter")与页面季度计算使用。
import dayjs from "dayjs";

dayjs.extend(function quarterPatch(option, Dayjs) {
  const proto = Dayjs.prototype;
  const isQuarterUnit = (units) =>
    typeof units === "string" && units.toLowerCase().indexOf("q") === 0;

  proto.quarter = function (q) {
    if (q === undefined) return Math.ceil((this.month() + 1) / 3);
    return this.month(this.month() - (this.month() % 3) + (q - 1) * 3);
  };

  const oldStartOf = proto.startOf;
  proto.startOf = function (units, startOf) {
    if (isQuarterUnit(units)) {
      const head = this.month(this.month() - (this.month() % 3));
      return oldStartOf.call(head, "month", startOf);
    }
    return oldStartOf.call(this, units, startOf);
  };

  const oldEndOf = proto.endOf;
  proto.endOf = function (units) {
    if (isQuarterUnit(units)) {
      const tail = this.month(this.month() + (2 - (this.month() % 3)));
      return oldEndOf.call(tail, "month");
    }
    return oldEndOf.call(this, units);
  };

  const oldAdd = proto.add;
  proto.add = function (value, units) {
    if (isQuarterUnit(units)) {
      return this.month(this.month() + Number(value) * 3);
    }
    return oldAdd.call(this, value, units);
  };

  const oldFormat = proto.format;
  proto.format = function (fmt) {
    if (typeof fmt !== "string" || fmt.indexOf("Q") === -1) {
      return oldFormat.call(this, fmt);
    }
    const slots = [];
    // 先摘除方括号字面量,再替换 Q/Qo token,避免误伤字面量
    let str = fmt.replace(/\[[^\]]*\]/g, (m) => {
      slots.push(m);
      return `\u0001${slots.length - 1}\u0001`;
    });
    const q = Math.ceil((this.month() + 1) / 3);
    str = str.replace(/Qo|Q/g, `[${q}]`);
    str = str.replace(/\u0001(\d+)\u0001/g, (m, idx) => slots[Number(idx)]);
    return oldFormat.call(this, str);
  };
});

export default dayjs;
