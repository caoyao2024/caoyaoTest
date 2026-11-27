// TODO(eview-react): ProgressBar 未覆盖，当前手写最小可用版（见 handwrite-templates.md §8）
function SimpleProgress({ percent, status = "normal", size, format }) {
  const isError = status === "exception" || status === "error";
  const color = isError
    ? "var(--error, #E02128)"
    : status === "success"
      ? "var(--success, #62B42E)"
      : "var(--primary, #0067D1)";
  const p = Math.min(100, Math.max(0, percent));
  const height = size === "small" ? "6px" : "8px";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          flex: 1,
          height,
          background: "var(--hover, rgba(0,0,0,0.05))",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${p}%`,
            height: "100%",
            background: color,
            transition: "width .2s",
          }}
        />
      </div>
      <span
        style={{
          color: "var(--on-surface-variant, #777)",
          minWidth: "40px",
          textAlign: "right",
        }}
      >
        {format ? format(p) : `${p}%`}
      </span>
    </div>
  );
}

export default SimpleProgress;
