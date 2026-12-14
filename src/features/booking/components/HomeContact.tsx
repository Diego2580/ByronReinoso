import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { contactLinks } from "@/content/site";
import styles from "./homeContact.module.css";

export function HomeContact() {
  return (
    <section className={styles.section} aria-labelledby="home-contact-title">
      <div className={styles.layout}>
        <header>
          <p className={styles.eyebrow}>07 / HABLEMOS</p>
          <h2 id="home-contact-title" className={styles.title}>
            Tu próximo proyecto empieza con una conversación.
          </h2>
        </header>
        <div className={styles.details}>
          <p className={styles.description}>
            Cada negocio tiene algo diferente que contar. Cuéntame qué necesitas
            y encontraremos la mejor manera de llevarlo a la web.
          </p>
          {contactLinks.whatsapp && (
            <a className={styles.secondary} href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              ¿Prefieres WhatsApp?
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {contactLinks.email && (
            <a className={styles.secondary} href={contactLinks.email}>
              <Mail size={16} aria-hidden="true" />
              También puedes escribirme por correo
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
