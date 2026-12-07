import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SolutionHeroVisual } from "./SolutionHeroVisual";
import { SolutionSelector } from "./SolutionSelector";
import s from "./solutions.module.css";
import { site } from "@/content/site";
export const metadata: Metadata = {
  title: "Soluciones de diseño web",
  description: site.pages.solutions.description,
};
export default function SolutionsPage() {
  const intro = site.pages.solutions;
  return (
    <main id="contenido" className={s.page}>
      <section className={s.hero} aria-labelledby="solutions-title">
        <div className={s.inner}>
          <div className={s.heroCopy}>
            <p className={s.label}>01 / {intro.label}</p>
            <h1 id="solutions-title">{intro.title}</h1>
            <p>{intro.description}</p>
            <a className={s.primary} href="#soluciones">
              Explorar las soluciones <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </div>
          <SolutionHeroVisual />
        </div>
      </section>

      <SolutionSelector>
        <div className={s.closing}>
          <h2 id="closing-title">Tu próximo paso comienza aquí.</h2>
          <p className={s.intro}>Cuéntame qué necesita tu negocio y conversemos sobre la web que mejor lo acompañe.</p>
          <Link className={s.primary} href="/contacto">
            Conversemos sobre tu proyecto <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </SolutionSelector>
    </main>
  );
}
