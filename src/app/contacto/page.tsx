import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { contact, contactLinks, site } from "@/content/site";
import { ContactCinematicVisual } from "./ContactCinematicVisual";
import { ProjectForm } from "./ProjectForm";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contacto y diagnóstico",
  description: site.pages.contact.description,
};

const diagnosticTopics = [
  "Conocer tu negocio",
  "Comprender tus objetivos",
  "Identificar lo que necesitas",
  "Definir el siguiente paso",
];

export default function ContactPage() {
  const calendar = contact.calendarUrl.trim();
  const channels = [
    { title: "WhatsApp Business", Icon: MessageCircle, href: contactLinks.whatsapp, value: contact.whatsappNumber, external: true },
    { title: "Correo electrónico", Icon: Mail, href: contactLinks.email, value: contact.email, external: false },
  ].filter(({ href }) => href);

  return (
    <main id="contenido" className={s.page}>
      <header className={s.hero}>
        <div className={s.inner}>
          <div className={s.heroCopy}>
            <p className={s.label}>01 / Contacto</p>
            <h1>Hablemos de lo que sigue para tu negocio.</h1>
            <p>Cada proyecto comienza con una conversación. Cuéntame qué necesitas y encontremos la dirección adecuada.</p>
            <div className={s.actions}>
              <a href="#diagnostico" className={s.button}>Explorar el diagnóstico <ArrowDownRight size={18} aria-hidden="true" /></a>
              <a href="#otras-formas" className={s.textLink}>Otras formas de contacto <ArrowDownRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <ContactCinematicVisual />
        </div>
      </header>

      <section id="diagnostico" className={s.diagnostic} aria-labelledby="diagnostic-title">
        <div className={s.inner}>
          <div className={s.heading}>
            <p className={s.label}>02 / El primer paso</p>
            <h2 id="diagnostic-title">Empecemos por entender tu negocio.</h2>
            <p>Quiero conocer lo que haces y qué lugar puede ocupar la web en tu negocio. Hablemos de lo que te gustaría cambiar y de por dónde empezar.</p>
          </div>
          <div className={s.diagnosticPanel}>
            <div className={s.duration}>15–20 <span>minutos</span></div>
            <p className={s.diagnosticType}>Sin compromiso · Conversación personalizada</p>
            <ol>{diagnosticTopics.map((topic) => <li key={topic}>{topic}</li>)}</ol>
            {calendar ? (
              <a href={calendar} className={s.button}>Agendar diagnóstico <ArrowUpRight size={18} aria-hidden="true" /></a>
            ) : (
              <>
                <button type="button" className={s.button} disabled aria-describedby="agenda-status">Agendar diagnóstico</button>
                <p id="agenda-status" className={s.note}>La agenda en línea todavía no está disponible.</p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className={s.project} aria-labelledby="project-title">
        <div className={s.inner}>
          <div className={s.heading}>
            <p className={s.label}>03 / Tu proyecto</p>
            <h2 id="project-title">Cuéntame qué tienes en mente.</h2>
          </div>
          <ProjectForm />
        </div>
      </section>

      <section id="otras-formas" className={s.channels} aria-labelledby="channels-title">
        <div className={s.inner}>
          <div className={s.heading}>
            <p className={s.label}>04 / Otras formas de contacto</p>
            <h2 id="channels-title">También podemos conversar directamente.</h2>
            <p>Para preguntas, colaboraciones y consultas profesionales.</p>
            <p className={s.label}>{site.location}</p>
          </div>
          <ul>
            {channels.map(({ title, Icon, href, value, external }) => (
              <li key={title}>
                <Icon size={21} aria-hidden="true" />
                <div>
                  <h3>
                    <a className={s.textLink} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                      {title} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </h3>
                  <p className={s.contactValue}>{value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.closing} aria-labelledby="closing-title">
        <div className={s.inner}>
          <h2 id="closing-title">Las grandes ideas comienzan hablando.</h2>
          <a href="#diagnostico" className={s.textLink}>Volver al diagnóstico <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
    </main>
  );
}
