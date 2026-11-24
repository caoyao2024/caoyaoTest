import "./index.css";

export default function DemoBlock({ title, note, bare = false, spanFull = false, className = "", children }) {
  const cls = ["demo-block", spanFull ? "span-full" : "", className].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      <div className="demo-meta">
        <h3 className="demo-title">{title}</h3>
        {note ? <p className="demo-note">{note}</p> : null}
      </div>
      {bare ? children : <div className="demo-stage">{children}</div>}
    </div>
  );
}
