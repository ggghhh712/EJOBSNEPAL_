import CardGrid from "../../components/CardGrid";
import PageHero from "../../components/PageHero";
import CallToAction from "../../components/sections/CallToAction";
import Partners from "../../components/sections/Partners";

export const metadata = { title: "About Us - E-Jobs Nepal" };

const mission = [
  ["Our Mission", "To bridge Nepal’s professional talent with global demand, delivering recruitment and outsourcing solutions that create real value for businesses and real opportunity for people."],
  ["Our Vision", "To become the most trusted recruitment and BPO partner for businesses operating between Nepal and the international market, known for integrity, quality, and results."],
];
const values = [
  ["Transparent by Default", "We communicate clearly at every stage with clients, candidates, and partners. No hidden steps, no vague timelines, no surprises."],
  ["Accountable in Everything", "We take ownership of the work we deliver. If something is not right, we fix it. Our reputation is built on how we handle problems, not just successes."],
  ["Honest Representation", "Every role we list is genuine. Every candidate we put forward has been properly screened. We do not place people to fill a quota we place people to make a lasting fit."],
];
const different = [
  ["Nepal-Specific Expertise", "We know the Nepali talent market in depth: the sectors, the salary expectations, the skills available, and the professional culture."],
  ["Cost-Effective by Design", "Outsourcing to Nepal offers some of the best value in Asia. We structure our services to maximize that advantage without compromising on quality."],
  ["International Standards", "We work with clients in the UK and Europe, so we understand what global employers expect in communication, accountability, and output quality."],
  ["End-to-End Management", "From the first conversation to post-placement support, we handle the full process. You are not left to manage a pipeline, we manage it for you."],
];

export default function About() {
  return (
    <>
      <PageHero image="hero-1.jpg" title="Bridging Nepal’s Talent with the World’s Demand" text="Ejobs Nepal was built on a simple belief that skilled Nepali professionals deserve access to the right opportunities, and that businesses deserve access to reliable, cost-effective talent and outsourcing solutions." />
      <section className="split">
        <div>
          <h2>Our Story</h2>
          <p>Nepal has no shortage of capable, ambitious professionals. What it has lacked is a structured, trustworthy platform that connects that talent to employers both locally and internationally.</p>
          <p>E-Jobs Nepal was founded to close that gap. We started with a clear focus: to provide businesses in Nepal, the UK, and Europe with recruitment and business process outsourcing services that are professional, transparent, and genuinely cost-effective.</p>
          <p>In a short time, we have grown into a company that helps organisations find and hire the right people, and outsource business functions to skilled Nepali teams at a fraction of in-house costs.</p>
          <p>We are based in Kathmandu, but our work reaches far beyond Nepal’s borders.</p>
        </div>
        <img src="/images/about-1.jpg" alt="" />
      </section>
      <section className="tint">
        <h2>Our Mission and Vision</h2>
        <CardGrid items={mission} />
        <div className="grid">{[2, 3].map((n) => <img key={n} className="photo" src={`/images/about-${n}.jpg`} alt="" />)}</div>
      </section>
      <section>
        <h2>Integrity Is Not a Policy. It Is How We Operate.</h2>
        <CardGrid items={values} />
      </section>
      <section className="tint">
        <h2>What Makes E-Jobs Different</h2>
        <CardGrid items={different} />
      </section>
      <Partners />
      <CallToAction />
    </>
  );
}
