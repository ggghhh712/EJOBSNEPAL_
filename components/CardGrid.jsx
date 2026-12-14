import Reveal from "./Reveal";
import Icon from "./Icon";

// items: [title, text, iconName?]
export default function CardGrid({ items }) {
  return (
    <div className="grid">
      {items.map(([title, text, icon], i) => (
        <Reveal key={title} delay={i * 80} className="card">
          {icon && <Icon name={icon} />}
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
    </div>
  );
}
