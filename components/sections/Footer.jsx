import { S, NAV } from "../../data/content";

export default function Footer() {
  return (
      <footer>
        <div>
          <img src="/images/footer-logo.png" alt="E-Jobs Nepal" className="logo" />
          <p>Nepal’s trusted recruitment &amp; BPO partner – helping businesses hire smarter and operate leaner.</p>
          <p>+977-14533922<br />Putalisadak, Kathmandu<br />info@ejobsnp.com</p>
        </div>
        <div><h3>Pages</h3>{NAV.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
        <div>
          <h3>Legal</h3>
          <a href={`${S}/privacy-policy/`}>Privacy Policy</a>
          <a href={`${S}/termsconditions/`}>Terms &amp; Conditions</a>
        </div>
      </footer>
  );
}
