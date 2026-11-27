// Layer: hooks — 事件流全局状态机（筛选 / 实时滚动 / 处置流转 / 指标派生）

import { useState, useEffect, useMemo, useRef } from "react";
import dayjs from "dayjs";
import { STANDALONE_EVENTS, AGGREGATE_EVENTS, buildPushEvent, TODAY } from "../mock/events.js";
import {
  TYPE_MAP,
  LEVEL_MAP,
  RING_RANGE_MAP,
  DEFAULT_FILTER_TYPES,
  AGGREGATE_POINT_ID,
} from "../constants/stream-meta.jsx";

const INITIAL_EVENTS = [...STANDALONE_EVENTS, ...AGGREGATE_EVENTS];

const DEFAULT_FILTERS = {
  keyword: "",
  level: "all",
  types: [...DEFAULT_FILTER_TYPES],
  dateRange: null,
  timeStart: null,
  timeEnd: null,
  ringRange: "all",
};

function eventMatches(ev, filters, section) {
  if (ev.sectionName !== section) return false;
  if (filters.keyword) {
    const kw = filters.keyword.trim().toLowerCase();
    const hay = `${ev.eventId} ${ev.pointId} ${ev.pointName} ${ev.owner} ${TYPE_MAP[ev.type].label}`.toLowerCase();
    if (!hay.includes(kw)) return false;
  }
  if (filters.level !== "all" && ev.level !== filters.level) return false;
  if (filters.types.length > 0 && !filters.types.includes(ev.type)) return false;
  if (filters.dateRange && filters.dateRange[0] && filters.dateRange[1]) {
    const d = dayjs(ev.occurTime);
    if (d.isBefore(filters.dateRange[0].startOf("day")) || d.isAfter(filters.dateRange[1].endOf("day"))) return false;
  }
  if (filters.timeStart || filters.timeEnd) {
    const m = dayjs(ev.occurTime);
    const mins = m.hour() * 60 + m.minute();
    const s = filters.timeStart ? filters.timeStart.hour() * 60 + filters.timeStart.minute() : null;
    const e = filters.timeEnd ? filters.timeEnd.hour() * 60 + filters.timeEnd.minute() : null;
    if (s !== null && e !== null) {
      if (s <= e) {
        if (mins < s || mins > e) return false;
      } else if (mins < s && mins > e) {
        return false;
      }
    } else if (s !== null && mins < s) {
      return false;
    } else if (e !== null && mins > e) {
      return false;
    }
  }
  const range = RING_RANGE_MAP[filters.ringRange];
  if (range && (ev.ringNo < range.min || ev.ringNo > range.max)) return false;
  return true;
}

export function useEventStream() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [dispatchTargetId, setDispatchTargetId] = useState(null);
  const [ignoredIds, setIgnoredIds] = useState([]);
  const [riskEvents, setRiskEvents] = useState([]);
  const [live, setLive] = useState(true);
  const [newIds, setNewIds] = useState(() => INITIAL_EVENTS.filter((e) => e.isNew).map((e) => e.eventId));
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [line, setLine] = useState("line6");
  const [section, setSection] = useState("科园站—云谷站");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [resultBanner, setResultBanner] = useState(null);
  const pushIdx = useRef(0);
  const nextRing = useRef(1290);

  // 实时滚动：每 9 秒推送一条新事件（置顶 + 「新」标识）
  useEffect(() => {
    if (!live) return undefined;
    const timer = setInterval(() => {
      const ev = buildPushEvent(pushIdx.current, nextRing.current);
      pushIdx.current += 1;
      nextRing.current += 1;
      setEvents((prev) => [ev, ...prev]);
      setNewIds((prev) => [...prev, ev.eventId]);
    }, 9000);
    return () => clearInterval(timer);
  }, [live]);

  const visibleEvents = useMemo(() => {
    return events
      .filter((ev) => !ignoredIds.includes(ev.eventId) && eventMatches(ev, filters, section))
      .slice()
      .sort((a, b) => dayjs(b.occurTime).valueOf() - dayjs(a.occurTime).valueOf());
  }, [events, ignoredIds, filters, section]);

  // 流渲染项：独立事件卡 + 聚合卡（按该组最新事件时间参与排序）
  const aggregateGroup = visibleEvents.filter(
    (ev) => ev.pointId === AGGREGATE_POINT_ID && ev.disposalStatus !== "disposed"
  );
  const streamItems = useMemo(() => {
    const items = visibleEvents
      .filter((ev) => ev.pointId !== AGGREGATE_POINT_ID)
      .map((ev) => ({ kind: "event", key: ev.eventId, time: ev.occurTime, event: ev }));
    if (aggregateGroup.length > 0) {
      const newest = aggregateGroup[0];
      items.push({ kind: "aggregate", key: "aggregate-card", time: newest.occurTime, events: aggregateGroup });
    }
    return items.sort((a, b) => dayjs(b.time).valueOf() - dayjs(a.time).valueOf());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleEvents]);

  // 分页越界回退
  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(streamItems.length / pageSize));
    if (page > maxPage) setPage(maxPage);
  }, [streamItems.length, pageSize, page]);

  const pagedItems = live
    ? streamItems
    : streamItems.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize);

  const selectedEvent = useMemo(
    () => events.find((ev) => ev.eventId === selectedEventId) || null,
    [events, selectedEventId]
  );

  const notificationList = useMemo(
    () =>
      events
        .filter((ev) => !ignoredIds.includes(ev.eventId))
        .slice()
        .sort((a, b) => dayjs(b.occurTime).valueOf() - dayjs(a.occurTime).valueOf())
        .slice(0, 5),
    [events, ignoredIds]
  );

  // 指标条派生（当前区间口径，不受流筛选影响）
  const metrics = useMemo(() => {
    const scoped = events.filter((ev) => !ignoredIds.includes(ev.eventId) && ev.sectionName === section);
    const todayCount = scoped.filter((ev) => ev.occurTime.slice(0, 10) === TODAY).length;
    const unconfirmed = scoped.filter((ev) => ev.disposalStatus === "pending").length;
    const criticalPending = scoped.filter((ev) => ev.disposalStatus === "pending" && ev.level === "critical").length;
    const latestRing = scoped.reduce((acc, ev) => Math.max(acc, ev.ringNo), 0);
    let maxSettlement = 0;
    let maxSettlementPoint = "—";
    scoped.forEach((ev) => {
      if (ev.type === "surfaceSettlement" && ev.monitorValue > maxSettlement) {
        maxSettlement = ev.monitorValue;
        maxSettlementPoint = ev.pointId;
      }
    });
    return { todayCount, unconfirmed, criticalPending, latestRing, maxSettlement, maxSettlementPoint };
  }, [events, ignoredIds, section]);

  // ── 动作 ──
  const toggleLive = (checked) => {
    setLive(checked);
    if (checked) setPage(1);
  };

  const updateFilter = (patch) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ ...DEFAULT_FILTERS, types: [...DEFAULT_FILTER_TYPES] });
    setPage(1);
  };

  const changeLine = (lineKey, firstSection) => {
    setLine(lineKey);
    setSection(firstSection);
    setPage(1);
  };

  const changeSection = (value) => {
    setSection(value);
    setPage(1);
  };

  const selectEvent = (eventId) => {
    setSelectedEventId(eventId);
    setNewIds((ids) => ids.filter((id) => id !== eventId));
  };

  const confirmEvent = (eventId) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.eventId === eventId && ev.disposalStatus === "pending"
          ? {
              ...ev,
              disposalStatus: "confirmed",
              extraHistory: [
                ...ev.extraHistory,
                { offsetMin: 3, title: "值班工程师确认", desc: `值守工程师确认事件 ${eventId}，等待处置措施。` },
              ],
            }
          : ev
      )
    );
  };

  const ignoreEvent = (eventId) => {
    setIgnoredIds((prev) => [...prev, eventId]);
    setNewIds((ids) => ids.filter((id) => id !== eventId));
    setSelectedEventId((cur) => (cur === eventId ? null : cur));
    setDispatchTargetId((cur) => (cur === eventId ? null : cur));
  };

  const dispatchEvent = (eventId) => {
    selectEvent(eventId);
    setDispatchTargetId(eventId);
  };

  const submitDisposal = (eventId, payload) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.eventId === eventId
          ? {
              ...ev,
              disposalStatus: "disposed",
              extraHistory: [
                ...ev.extraHistory,
                {
                  offsetMin: 3,
                  title: "值班工程师确认",
                  desc: `值守工程师确认事件 ${eventId}，同步通知责任人 ${payload.owner}。`,
                },
                {
                  offsetMin: 12,
                  title: `处置措施：${payload.measure}`,
                  desc: `责任人 ${payload.owner}，预计完成 ${payload.eta}。${payload.remark ? "备注：" + payload.remark : ""}`,
                },
              ],
            }
          : ev
      )
    );
    if (payload.escalate) {
      setRiskEvents((prev) => [...prev, { eventId, time: dayjs().format("YYYY-MM-DD HH:mm:ss") }]);
    }
    setResultBanner({
      type: "success",
      text: `事件 ${eventId} 处置已提交：${payload.measure} · 责任人 ${payload.owner} · 预计完成 ${payload.eta}`,
    });
    setDispatchTargetId((cur) => (cur === eventId ? null : cur));
  };

  const clearResultBanner = () => setResultBanner(null);
  const setPageState = (p, ps) => {
    setPage(p);
    if (ps) setPageSize(ps);
  };

  return {
    // 数据
    events,
    visibleEvents,
    streamItems,
    pagedItems,
    streamTotal: streamItems.length,
    selectedEvent,
    selectedEventId,
    dispatchTargetId,
    notificationList,
    newIds,
    riskEvents,
    metrics,
    // 筛选与上下文
    filters,
    live,
    line,
    section,
    page,
    pageSize,
    resultBanner,
    // 动作
    toggleLive,
    updateFilter,
    clearFilters,
    changeLine,
    changeSection,
    selectEvent,
    confirmEvent,
    ignoreEvent,
    dispatchEvent,
    submitDisposal,
    clearResultBanner,
    setPage: setPageState,
    // 枚举便捷引用
    levelMap: LEVEL_MAP,
    typeMap: TYPE_MAP,
  };
}
