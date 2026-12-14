import { partners } from "../../data/content";

export default function Partners() {
  return (
        <section className="partners">
          {partners.map((href, i) => <a key={href} href={href}><img src={`/images/p${i + 1}.${i ? "png" : "webp"}`} alt={new URL(href).hostname} /></a>)}
        </section>
  );
}
