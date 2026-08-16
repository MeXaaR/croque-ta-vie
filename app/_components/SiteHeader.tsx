import Link from "next/link";
import { bookingUrl, routes } from "../_data/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Croque Ta Vie, accueil">
        <img className="brand-mascot" src="/croque-ta-vie-carotte.png" alt="" />
        <span className="brand-name">Croque Ta Vie <em>Avec Anna</em></span>
      </Link>
      <nav className="desktop-nav" aria-label="Navigation principale">
        {routes.slice(0, 6).map((route) => <a href={route.href} key={route.href}>{route.label}</a>)}
      </nav>
      <details className="desktop-more">
        <summary>Plus</summary>
        <nav aria-label="Autres pages">{routes.slice(6).map((route) => <a href={route.href} key={route.href}>{route.label}</a>)}</nav>
      </details>
      <a className="button button-small header-booking" href={bookingUrl} target="_blank" rel="noreferrer">Prendre rendez-vous</a>
      <details className="mobile-menu">
        <summary aria-label="Ouvrir le menu">Menu</summary>
        <nav aria-label="Navigation mobile">{routes.map((route) => <a href={route.href} key={route.href}>{route.label}</a>)}</nav>
      </details>
    </header>
  );
}
