import "./index.css";

export default function SectionBlock({ id, index, title, description, children }) {
  return (
    <section id={id} className="section-block">
      <header className="section-head">
        <span className="section-index">{index}</span>
        <div className="section-head-text">
          <h2 className="section-title">{title}</h2>
          <p className="section-desc">{description}</p>
        </div>
      </header>
      <div className="section-grid">{children}</div>
    </section>
  );
}
