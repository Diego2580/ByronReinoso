"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./homeAbout.module.css";

const portraits = [
  {
    src: "/images/about/byron-personal.jpeg",
    alt: "Byron sonríe a cámara con camisa blanca.",
    label: "01 / LA PERSONA",
    className: styles.personal,
  },
  {
    src: "/images/about/byron-profesional.jpeg",
    alt: "Byron con traje azul y micrófono en una feria.",
    label: "02 / EL PROFESIONAL",
    className: styles.professional,
  },
];

export function HomeAbout() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 62rem)",
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top bottom", end: "top 16%", scrub: true },
      });
      timeline
        .from("figure", {
          xPercent: (index) => conditions.wide ? (index === 0 ? 6 : -6) : 0,
          y: conditions.wide ? 0 : 18, scale: 0.965, duration: 1,
        }, 0)
        .from("[data-line]", { yPercent: 82, opacity: 0.35, duration: 0.47, stagger: 0.075 }, 0)
        .from("[data-story]", { y: 10, opacity: 0.55, duration: 0.45 }, 0.3)
        .from("figcaption", { y: 5, opacity: 0.25, duration: 0.25 }, 0.75);
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={section} id="sobre-mi" aria-labelledby="byron-title" className={styles.section}>
      <div className={styles.spread}>
        <header className={styles.copy}>
          <p className={styles.eyebrow}>06 / DETRÁS DE CADA PROYECTO</p>
          <h2 id="byron-title" className={styles.title}>
            {["Soy Byron.", "Estrategia en la cabeza.", "Diseño en las manos."].map((line) => (
              <span className={styles.mask} key={line}><span data-line>{line} </span></span>
            ))}
          </h2>
          <p className={styles.description} data-story>
            Llevo 10 años trabajando en marketing y gestión de marca. Mi forma de diseñar una web empieza por entender el negocio que hay detrás.
          </p>
        </header>
        {portraits.map(({ src, alt, label, className }) => (
          <figure key={src} className={className}>
            <div className={styles.frame}>
              <Image src={src} alt={alt} fill sizes="(min-width: 1550px) 390px, (min-width: 992px) 25vw, (min-width: 768px) 310px, 44vw" />
            </div>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
        <Link className={styles.link} href="/sobre-mi" data-story>
          Conoce mi historia
          <span className={styles.linkIcon} aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </Link>
        <span className={styles.monogram} aria-hidden="true">br.</span>
      </div>
    </section>
  );
}
