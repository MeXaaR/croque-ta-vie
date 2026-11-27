import Link from "next/link";
import { address, bookingUrl, email, phoneDisplay, phoneHref } from "../_data/site";

export function SiteFooter() {
  return (
    <footer>
      <Link className="brand brand-footer" href="/"><img className="brand-mascot" src="/croque-ta-vie-carotte.png" alt="" /><span className="brand-name">Croque Ta Vie <em>Avec Anna</em></span></Link>
      <p>La nutrition comme carburant d’une vie qui bouge.</p>
      <div className="footer-links">
        <a href={bookingUrl} target="_blank" rel="noreferrer">Rendez-vous</a>
        <a href={phoneHref}>{phoneDisplay}</a>
        <a href={`mailto:${email}`}>{email}</a>
        <a href="/consultations-suivis-tarifs">Tarifs</a>
        <a href="/me-contacter">Me contacter</a>
      </div>
      <small>{address}<br />© 2026 Anna Lorand · Diététicienne nutritionniste</small>
    </footer>
  );
}
