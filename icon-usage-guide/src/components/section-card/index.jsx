// Layer 3 — 章节卡片：统一的 section 容器（序号 + 标题 + 简介 + demo 区）
export default function SectionCard({ index, title, desc, children, className = "" }) {
  return (
    <section className={`sec-card ${className}`}>
      <header className="sec-head">
        <span className="sec-no">{index}</span>
        <div className="sec-titlewrap">
          <h3 className="sec-title">{title}</h3>
          {desc ? <p className="sec-desc">{desc}</p> : null}
        </div>
      </header>
      <div className="sec-body">{children}</div>
    </section>
  );
}
