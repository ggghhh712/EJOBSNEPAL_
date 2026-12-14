import { Poppins } from "next/font/google";
import Reveal from "../Reveal";
import Icon from "../Icon";
import { team } from "../../data/content";

// This section keeps its original Poppins look, independent of the site font.
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "600", "700"] });

export default function Team() {
  return (
    <section className={`team ${poppins.className}`}>
      <span className="team-eyebrow">Who we are</span>
      <h2>Why Build Your Team <em>with E-Jobs Nepal?</em></h2>
      <div className="team-grid">
        {team.map(([title, text], i) => (
          <Reveal key={title} delay={i * 80} className="team-card">
            <span className="team-icon"><Icon name="users" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
