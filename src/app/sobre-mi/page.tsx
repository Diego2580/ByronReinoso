import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import s from "./about.module.css";

export const metadata: Metadata = {
  title: "Sobre Byron",
  description: "Soy Byron Reinoso. Trabajo en estrategia de marca y diseño web para negocios de Nueva York y Nueva Jersey.",
};

const principles = [
  ["Estrategia antes que estética.", "Cada decisión visual debe responder a una intención. Busco que el diseño comunique lo importante y contribuya a los objetivos del negocio."],
  ["Claridad antes que complejidad.", "Una buena experiencia digital permite entender la propuesta, encontrar información y actuar sin obstáculos innecesarios."],
  ["Diseño con intención.", "Cada imagen, interacción y decisión de contenido debe contribuir a una presencia digital coherente."],
];

const number = (index: number) => String(index + 1).padStart(2, "0");

function AboutHero() {
  return (
    <header className={s.hero}>
      <div className={s.inner}>
        <div className={s.heroTitle}>
          <p className={s.label}>01 / Presentación</p>
          <h1><span>Una mirada estratégica </span><span>detrás de cada proyecto.</span></h1>
        </div>
        <figure className={s.portrait}>
          <div className={s.orbit} aria-hidden="true" />
          <Image src="/images/about/byron-personal.jpeg" alt="Byron Reinoso, sonriente y con camisa blanca." width={1262} height={1600} sizes="(min-width: 1200px) 470px, (min-width: 880px) 39vw, (min-width: 600px) 480px, 90vw" preload />
        </figure>
        <p className={s.heroCopy}>Soy Byron Reinoso y trabajo en estrategia de marca y diseño web. Empiezo por comprender el negocio y lo que necesita comunicar. A partir de ahí, doy forma a una presencia digital coherente con lo que ofrece.</p>
      </div>
    </header>
  );
}

function AboutPerspective() {
  return (
    <section className={s.perspective} aria-labelledby="about-perspective">
      <div className={s.inner}>
        <div className={s.perspectiveTitle}>
          <p className={s.label}>02 / Mi trayectoria</p>
          <h2 id="about-perspective">Una buena web empieza mucho antes del diseño.</h2>
        </div>
        <figure className={s.reportage}>
          <div className={s.reportageFrame}>
            <Image src="/images/about/byron-profesional.jpeg" alt="Byron con traje azul y micrófono en una feria." width={1108} height={1600} sizes="(min-width: 1230px) 460px, (min-width: 768px) 40vw, (min-width: 525px) 460px, 88vw" />
          </div>
          <figcaption className={s.label}>En una feria, micrófono en mano</figcaption>
        </figure>
        <div className={s.perspectiveCopy}>
          <p>Durante 10 años he trabajado en marketing y gestión de marca, entendiendo cómo los negocios construyen su identidad y conectan con las personas.</p>
          <p>Soy ingeniero en Marketing y máster en Gestión de Marca por UNIR. Dirigir mi propia consultora en Ecuador me ayudó a entender que una presencia digital necesita algo más que una buena apariencia.</p>
          <p>Hoy reúno esa experiencia para conectar estrategia, comunicación y diseño web, creando presencias digitales coherentes con lo que cada negocio realmente ofrece.</p>
          <div className={s.trajectoryDetails}>
            <div className={s.experience}>
              <strong>10 años</strong>
              <span>Marketing y gestión de marca</span>
            </div>
            <ul className={s.education} aria-label="Formación académica">
              <li>Ingeniería en Marketing</li>
              <li>Máster en Gestión de Marca · UNIR</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPrinciples() {
  return (
    <section className={s.principles} aria-labelledby="about-principles">
      <div className={s.inner}>
        <p className={s.label}>03 / Principios</p>
        <h2 id="about-principles">Tres ideas que orientan mi trabajo.</h2>
        <ol className={s.principleList}>
          {principles.map(([title, body], index) => (
            <li key={title}>
              <span className={s.bigNumber} aria-hidden="true">{number(index)}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AboutCollaboration() {
  return (
    <section className={s.collaboration} aria-labelledby="about-collaboration">
      <div className={s.inner}>
        <div>
          <p className={s.label}>04 / Colaboración</p>
          <h2 id="about-collaboration">Una relación directa. Un proyecto compartido.</h2>
        </div>
        <div className={s.collaborationCopy}>
          <p>Trabajo directamente contigo. Tú conoces tu negocio de primera mano y yo aporto una mirada estratégica para ayudarte a comunicar lo que lo hace propio.</p>
          <p>Durante el proyecto comparto las decisiones importantes y te explico por qué las propongo. Así puedes aportar tu perspectiva y saber qué estamos construyendo juntos.</p>
        </div>
      </div>
    </section>
  );
}

function AboutClosing() {
  return (
    <section className={s.closing} aria-labelledby="about-closing">
      <div className={s.inner}>
        <div>
          <p className={s.label}>05 / Conversemos</p>
          <h2 id="about-closing">Las buenas ideas empiezan con una conversación.</h2>
        </div>
        <div>
          <p>Cada negocio tiene algo propio que merece comunicarse bien. Si buscas una presencia digital clara, coherente y diseñada con intención, hablemos de tu proyecto.</p>
          <Link className={s.primary} href="/contacto">Hablemos de tu proyecto <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main id="contenido" className={s.page}>
      <AboutHero />
      <AboutPerspective />
      <AboutPrinciples />
      <AboutCollaboration />
      <AboutClosing />
    </main>
  );
}
