import CardGrid from "../../components/CardGrid";
import PageHero from "../../components/PageHero";
import CallToAction from "../../components/sections/CallToAction";

export const metadata = { title: "Our Services - E-Jobs Nepal" };

const recruitment = [
  ["Step 1: Brief & Understand", "We take time to understand your role requirements, company culture, and the specific skills you are looking for."],
  ["Step 2: Source & Screen", "We identify candidates from our talent network and carry out structured screening: reviewing CVs, conducting initial interviews, and verifying credentials."],
  ["Step 3: Present & Select", "We present a shortlist of qualified, vetted candidates for your review. You choose who to interview."],
  ["Step 4: Place & Support", "Once a placement is confirmed, we support the onboarding process and remain available for any post-placement queries."],
];
const bpo = [
  ["Data Entry & Processing", "High-volume, high-accuracy data handling. Our teams are trained in data entry, digitisation, database management, and document processing.", "data"],
  ["Customer Support & Call Centre", "Professional, brand-trained agents managing your inbound and outbound customer interactions across time zones.", "phone"],
  ["HR & Payroll Outsourcing", "End-to-end HR administration including onboarding, contract management, leave tracking, payroll processing, and compliance reporting.", "users"],
  ["Back-Office Operations", "Document management, scheduling, reporting, data formatting, admin support, and internal coordination with full confidentiality.", "office"],
  ["IT Support & Tech BPO", "Remote technical support, helpdesk services, software testing, and IT operations delivered by qualified Nepali tech professionals.", "it"],
  ["Finance & Accounting BPO", "Bookkeeping, accounts payable and receivable, bank reconciliations, financial reporting, and month-end close support.", "finance"],
];
const process = [
  ["Step 1: Tell Us What You Need", "Share your job brief, outsourcing scope, or general enquiry. We will respond within one business day."],
  ["Step 2: We Build Your Solution", "Our team designs a tailored recruitment plan or BPO setup based on your exact needs, timelines, and budget."],
  ["Step 3: We Deliver and Manage", "We source the talent, set up the team, and manage the day-to-day operations. You stay in control without carrying the operational burden."],
  ["Step 4: Ongoing Support", "We remain your dedicated partner providing performance oversight, team management, and responsive support at every stage."],
];

export default function Services() {
  return (
    <>
      <PageHero image="services-hero.png" title="Everything Your Business Needs to Hire and Scale" text="From sourcing your next key hire to managing entire business functions, Ejobs Nepal delivers recruitment and outsourcing services built for businesses in Nepal, the UK, and Europe." />
      <section className="split">
        <div>
          <h2>Connecting the Right People with the Right Roles</h2>
          <p>Recruitment is at the heart of what we do. We work directly with employers to understand their hiring requirements and then source, screen, and present only the most suitable candidates.</p>
          <p>Our network spans professionals across Nepal’s most active employment sectors.</p>
          <a className="btn" href="/contact">Talk to Our Recruitment Team</a>
        </div>
        <img src="/images/recruitment.png" alt="" />
      </section>
      <section className="tint">
        <h2>Our Recruitment Process</h2>
        <CardGrid items={recruitment} />
      </section>
      <section>
        <h2>Cut Costs. Keep Standards. Scale With Confidence.</h2>
        <CardGrid items={bpo} />
      </section>
      <section className="tint">
        <h2>Simple to Start. Structured to Deliver.</h2>
        <CardGrid items={process} />
      </section>
      <CallToAction />
    </>
  );
}
