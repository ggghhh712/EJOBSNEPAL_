import Reveal from "../Reveal";
import { APPLY, S } from "../../data/content";

const images = ["hero-1.jpg", "hero-2.jpg"];

export default function Hero() {
  return (
    <section className="split hero">
      <Reveal>
        <h1>
          <span>Hire Smarter.</span> <span>Outsource Efficiently.</span> <span>Grow Faster.</span>
        </h1>
        <p>We connect businesses with skilled Nepali talent and deliver cost-effective outsourcing solutions that help organisations grow without the overhead.</p>
        <a className="btn" href={APPLY}>Apply Now</a>
        <a className="btn line" href={`${S}/job-list/`}>Browse Jobs</a>
      </Reveal>
      <Reveal delay={120} className="collage">
        {images.map((file) => <img key={file} src={`/images/${file}`} alt="" />)}
        <div className="stat"><strong>400+</strong><span>Companies worldwide</span></div>
      </Reveal>
    </section>
  );
}
