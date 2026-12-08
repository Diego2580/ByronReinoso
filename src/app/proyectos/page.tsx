import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectsExplorer } from "./ProjectsExplorer";
import s from "./portfolio.module.css";

const description = "Cinco conceptos propios para explorar cómo una estrategia de marca puede tomar forma en la web.";
export const metadata: Metadata = {
  title: "Proyectos conceptuales",
  description,
};
export default function ProjectsPage() {
  return (
    <main id="contenido" className={s.page}>
      <header className={s.hero}>
        <div className={s.inner}>
          <div>
            <p className={s.label}>01 / PROYECTOS</p>
            <h1>Ideas claras.<br /><span>Presencias distintas.</span></h1>
          </div>
          <div className={s.heroCopy}>
            <p>{description}</p>
            <p className={s.note}>Ejemplos visuales de demostración. No representan encargos ni resultados de clientes.</p>
          </div>
        </div>
      </header>
      <ProjectsExplorer />
      <section className={s.closing} aria-labelledby="portfolio-contact">
        <div className={s.inner}>
          <p className={s.label}>04 / CIERRE</p>
          <h2 id="portfolio-contact">Tu proyecto también puede tomar forma así.</h2>
          <p>Si quieres una presencia digital clara, coherente y diseñada con intención, conversemos.</p>
          <Link href="/contacto" className={s.contact}>Agendar diagnóstico <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
