import { AlivioLogo } from "./AlivioLogo";
import Link from "next/link";
import { bookingUrl, navigation } from "../_data/site";
import { MenuDismiss } from "./MenuDismiss";

function MenuLinks({ mobile = false }: { mobile?: boolean }) {
  const group = mobile ? "mobile-sections" : "desktop-sections";
  return (
    <nav className="site-navigation" aria-label={mobile ? "Navigation mobile" : "Navigation principale"}>
      {navigation.map(section => section.children ? (
        <details className="nav-section" name={group} key={section.href}>
          <summary>{section.label}</summary>
          <div className="nav-links">
            <a className="nav-overview" href={section.href}>{section.overview} <span aria-hidden="true">→</span></a>
            {section.children.map(link => <a href={link.href} key={link.href}>{link.href === "/application-alivio" ? <AlivioLogo /> : link.label}</a>)}
          </div>
        </details>
      ) : <a href={section.href} key={section.href}>{section.label}</a>)}
      {mobile && <a className="button nav-booking" href={bookingUrl} target="_blank" rel="noreferrer">Prendre rendez-vous <span aria-hidden="true">↗</span></a>}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Croque Ta Vie, accueil">
        <img className="brand-mascot" src="/croque-ta-vie-carotte.png" alt="" width="51" height="51" />
        <span className="brand-name">Croque Ta Vie <em>Avec Anna</em></span>
      </Link>
      <MenuLinks />
      <a className="button button-small header-booking" href={bookingUrl} target="_blank" rel="noreferrer">Prendre rendez-vous</a>
      <details className="nav-mobile">
        <summary>Menu</summary>
        <MenuLinks mobile />
      </details>
      <MenuDismiss />
    </header>
  );
}
