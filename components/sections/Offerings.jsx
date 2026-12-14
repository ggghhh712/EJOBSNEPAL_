import CardGrid from "../CardGrid";
import { services } from "../../data/content";

export default function Offerings() {
  return (
        <section className="tint">
          <h2>One Company. Two Powerful Services.</h2>
          <CardGrid items={services} />
        </section>
  );
}
