// 右侧上下文面板通用区块容器
import { SvgIcon } from "@/shared/SvgIcon";
import "./index.css";

export default function SectionCard({ title, icon, extra, className, children }) {
  return (
    <section className={`section-card${className ? " " + className : ""}`}>
      <header className="section-card-head">
        <div className="section-card-title">
          {icon ? <SvgIcon src={icon} size="1rem" /> : null}
          <span>{title}</span>
        </div>
        {extra ? <div className="section-card-extra">{extra}</div> : null}
      </header>
      <div className="section-card-body">{children}</div>
    </section>
  );
}
