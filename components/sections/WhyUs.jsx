import { why } from "../../data/content";

export default function WhyUs() {
  return (
        <section className="split">
          <div className="points">
            <h2>Why Choose E-Jobs Nepal</h2>
            {why.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
          <img src="/images/why.jpg" alt="" />
        </section>
  );
}
