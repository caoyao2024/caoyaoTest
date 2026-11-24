import { SvgIcon } from "@/components/svg-icon";
import "./index.css";

const HERO_ICONS = ["server", "zap", "activity", "database", "network", "gauge", "cpu", "layers", "shield-check", "box"];

const HERO_CHIPS = ["6 大组件族", "50+ 类型示例", "8 类图表", "eview-ui", "亮暗双主题"];

export default function HeroBanner() {
  return (
    <section className="hero">
      <div className="hero-deco" aria-hidden="true">
        {HERO_ICONS.map((n) => (
          <SvgIcon key={n} src={n} size="1.25rem" />
        ))}
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow">
          <SvgIcon src="sparkles" size="0.875rem" />
          ICT Coder · Skill Gallery
        </p>
        <h1 className="hero-title">
          全量组件<span className="hero-accent">类型示例</span>一览
        </h1>
        <p className="hero-desc">
          覆盖基础、数据录入、数据展示、反馈、导航与图表六大组件族的全部类型变体，统一消费四层 Design Token，亮色 / 暗色主题实时跟随。
        </p>
        <div className="hero-chips">
          {HERO_CHIPS.map((c) => (
            <span key={c} className="hero-chip">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
