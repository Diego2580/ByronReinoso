import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import s from "./method.module.css";

const description = "Cada proyecto comienza entendiendo qué necesita realmente tu negocio. A partir de ahí, construyo una presencia digital con estrategia, intención y propósito.";

export const metadata: Metadata = {
  title: "Método de trabajo",
  description,
};

const steps = [
  {
    id: "descubrir",
    number: "01",
    name: "Descubrir",
    title: "Primero, entender.",
    purpose: "Entiendo cómo funciona tu negocio y qué debe comunicar tu marca antes de tomar decisiones de diseño.",
    tasks: ["Modelo de negocio", "Público objetivo", "Servicios y productos", "Necesidades y objetivos", "Mensaje de marca"],
    result: "Una comprensión clara del negocio y de sus necesidades digitales.",
  },
  {
    id: "definir",
    number: "02",
    name: "Definir",
    title: "Después, encontrar la dirección.",
    purpose: "Convierto lo que aprendí del negocio en una dirección estratégica y visual que guía el proyecto.",
    tasks: ["Enfoque de comunicación", "Mensaje principal", "Estructura de la web", "Dirección visual", "Prioridades del usuario"],
    result: "Una dirección clara para construir la experiencia digital.",
  },
  {
    id: "disenar",
    number: "03",
    name: "Diseñar",
    title: "Dar forma a la experiencia.",
    purpose: "Traduzco la estrategia en interfaces coherentes que ayudan a las personas a encontrar información y actuar.",
    tasks: ["Diseño de interfaces", "Jerarquía de contenidos", "Experiencia de usuario", "Diseño adaptable", "Interacciones y detalles visuales"],
    result: "Una experiencia digital diseñada para comunicar y facilitar la interacción.",
  },
  {
    id: "lanzar",
    number: "04",
    name: "Lanzar",
    title: "Preparar y llevar al mundo.",
    purpose: "Compruebo que la experiencia esté lista para publicarse, con las funcionalidades definidas para el proyecto.",
    tasks: ["Revisión de interfaces", "Comprobación en distintos tamaños de pantalla", "Navegación y enlaces", "Formularios y funcionalidades acordadas", "Optimización técnica y publicación"],
    result: "Una presencia digital preparada para utilizarse.",
  },
];

export default function MethodPage() {
  return (
    <main id="contenido" className={s.page}>
      <header className={s.hero}>
        <div className={s.inner}>
          <div className={s.heroCopy}>
            <p className={s.label}>01 / Método</p>
            <h1><span>Un proceso claro.</span><span>Una dirección definida.</span></h1>
            <p>{description}</p>
            <a className={s.textLink} href="#proceso">Explorar el proceso <ArrowDownRight size={18} aria-hidden="true" /></a>
          </div>
          <nav className={s.methodIndex} aria-label="Etapas del método">
            <div className={s.diagram} aria-hidden="true"><span /><span /><span /></div>
            <ol>
              {steps.map((step) => (
                <li key={step.id}>
                  <a href={`#${step.id}`}>
                    <span className={s.label}>{step.number}</span>
                    {step.name}
                    <ArrowDownRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <section className={s.intro} aria-labelledby="method-intro">
        <div className={s.inner}>
          <p className={s.label}>02 / El punto de partida</p>
          <h2 id="method-intro">No se trata solamente de diseñar una web.</h2>
          <div className={s.introCopy}>
            <p>Una presencia digital empieza por entender qué ofrece tu negocio, a quién quiere llegar y qué necesita comunicar.</p>
            <p>Con esa dirección, cada decisión de contenido, diseño e interacción responde a un propósito.</p>
          </div>
        </div>
      </section>

      <section id="proceso" className={s.process} aria-labelledby="method-process">
        <div className={s.inner}>
          <h2 id="method-process" className={s.label}>El proceso de trabajo</h2>
          <div className={s.timeline} data-method-timeline>
            <svg className={s.track} viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M1 0 V100" />
              <path d="M1 0 V100" pathLength="1" data-method-progress />
            </svg>
            <ol className={s.steps}>
              {steps.map((step) => (
                <li key={step.id} id={step.id} className={s.step}>
                  <div className={s.stepIndex} aria-hidden="true">{step.number}</div>
                  <div className={s.stepCopy}>
                    <p className={s.label}>{step.name}</p>
                    <h3>{step.title}</h3>
                    <p>{step.purpose}</p>
                  </div>
                  <div className={s.stepDetails}>
                    <ul>{step.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
                    <p className={s.result}><strong className={s.label}>Resultado</strong>{step.result}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={s.closing} aria-labelledby="method-contact">
        <div className={s.inner}>
          <h2 id="method-contact">Todo comienza con una buena conversación.</h2>
          <p>Si buscas construir una presencia digital clara, coherente y diseñada con intención, hablemos de tu proyecto.</p>
          <Link className={s.contact} href="/contacto">
            Hablemos de tu proyecto <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
