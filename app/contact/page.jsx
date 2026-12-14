import PageHero from "../../components/PageHero";

export const metadata = { title: "Contact - E-Jobs Nepal" };

export default function Contact() {
  return (
    <>
      <PageHero image="hero-2.jpg" title="Contact Us" text="Talk to our team about hiring, outsourcing or finding work." />
      <section className="split">
        <div>
          <h2>Address</h2><p>Putalisadak, Kathmandu, Nepal</p>
          <h2>Call Us</h2><p><a href="tel:+97714533922">+977-14533922</a></p>
          <h2>Email</h2><p><a href="mailto:info@ejobsnp.com">info@ejobsnp.com</a></p>
        </div>
        {/* Opens the visitor's email app. Replace with a form service or API route before launch. */}
        <form action="mailto:info@ejobsnp.com" method="post" encType="text/plain">
          <h2>Leave A Message</h2>
          <input name="name" placeholder="Your name" aria-label="Your name" required />
          <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
          <input name="subject" placeholder="Subject" aria-label="Subject" />
          <textarea name="message" rows="5" placeholder="Your comment" aria-label="Your comment" required />
          <button className="btn">Send message</button>
        </form>
      </section>
      <iframe className="map" title="Map" src="https://maps.google.com/maps?q=Putalisadak%2C%20Kathmandu%20Nepal&z=14&output=embed" />
    </>
  );
}
