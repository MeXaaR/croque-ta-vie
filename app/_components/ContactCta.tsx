import { AlivioLogo } from "./AlivioLogo";
import { address, bookingUrl, email, phoneDisplay, phoneHref } from "../_data/site";

export function ContactCta({ title = "On trouve votre équilibre ensemble.", brandLogo = false }: { title?: string; brandLogo?: boolean }) {
  return (
    <section className="contact page-contact">
      <div><p className="eyebrow light"><span /> Prêt·e à avancer ?</p><h2>{title}</h2></div>
      <div className="contact-panel">
        <p>Choisissez un créneau sur {brandLogo ? <AlivioLogo /> : "ALIVIO"}, ou contactez-moi directement.</p>
        <a className="button button-coral" href={bookingUrl} target="_blank" rel="noreferrer">Prendre rendez-vous <span>↗</span></a>
        <div className="contact-alternatives"><a href={phoneHref}>{phoneDisplay}</a><a href={`mailto:${email}`}>{email}</a></div>
        <small>Maison de santé · {address}</small>
      </div>
    </section>
  );
}
