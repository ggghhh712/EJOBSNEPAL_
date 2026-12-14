import { S } from "../../data/content";

export default function CallToAction() {
  return (
        <section className="cta">
          <h2>Ready to Hire, Outsource, or Find Work?</h2>
          <p>Talk to our team today and find out exactly how Ejobs Nepal can support your business or your career</p>
          <a className="btn" href="/contact">Post a Job</a>
          <a className="btn line" href={`${S}/job-list/`}>Browse Jobs</a>
        </section>
  );
}
