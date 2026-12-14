import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { contactLinks, site } from "@/content/site";
import s from "./footer.module.css";

export function Footer() {
  return (
    <footer className="footer wrap">
      <div className={`footer-main ${s.main}`}>
        <Link href="/" className="footer-name">
          {site.name}
          <span>{site.descriptor}</span>
        </Link>
        <nav aria-label="Navegación del pie">
          {site.nav.map((item) => (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={s.actions}>
          {contactLinks.whatsapp && (
            <a className={s.channel} href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
              <MessageCircle size={18} aria-hidden="true" />
            </a>
          )}
          {contactLinks.email && (
            <a className={s.channel} href={contactLinks.email} aria-label="Escribir por correo electrónico">
              <Mail size={18} aria-hidden="true" />
            </a>
          )}
          <a href="#top" className="back-top" aria-label={site.footer.top}>
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{site.location}</span>
        <span>{site.footer.credit}</span>
      </div>
    </footer>
  );
}
