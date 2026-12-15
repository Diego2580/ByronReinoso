"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";
import { SolutionPreview } from "./SolutionPreview";
import { solutions, type Solution } from "./solutions";
import s from "./solutions.module.css";

const heroProjects = [
  { ...solutions[0], image: "/projects/cafeteria.webp", alt: "Laptop con el proyecto conceptual de una cafetería." },
  { ...solutions[1], image: "/projects/gastronomia.webp", alt: "Laptop con el proyecto conceptual de un restaurante." },
  { ...solutions[2], image: "/projects/arquitectura.webp", alt: "Laptop con el proyecto conceptual de un estudio de arquitectura." },
];

function HeroWindow({ solution, sizes, className }: {
  solution: Solution;
  sizes: string;
  className: string;
}) {
  return (
    <div className={`${s.heroWindow} ${className}`}>
      <SolutionPreview solution={solution} eager sizes={sizes} />
      <p className={`${s.heroWindowDetail} ${s.label}`}>{solution.title}</p>
    </div>
  );
}

export function SolutionHeroVisual() {
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const moving = inView && tabVisible && !paused;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    const updateVisibility = () => setTabVisible(!document.hidden);
    observer.observe(element);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  function tilt(event: PointerEvent<HTMLElement>) {
    if (!moving || event.pointerType !== "mouse" || !window.matchMedia("(min-width: 56.25rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width * 2 - 1;
    const y = (event.clientY - top) / height * 2 - 1;
    cursor.current?.style.setProperty("--hero-y", `${x * 5}deg`);
    cursor.current?.style.setProperty("--hero-x", `${-y * 3.5}deg`);
  }

  function resetTilt() {
    cursor.current?.style.removeProperty("--hero-y");
    cursor.current?.style.removeProperty("--hero-x");
  }

  return (
    <figure className={s.heroVisual} data-paused={!moving}>
      <div className={s.heroStage} ref={stage}>
        <div className={s.heroPerspective} onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
          <div className={s.heroShadow} aria-hidden="true" />
          <div className={s.heroCursor} ref={cursor}>
            <div className={s.heroLaptop}>
              <div className={s.heroLid}>
                <SolutionPreview solution={heroProjects[2]} eager sizes="(min-width: 1200px) 510px, (min-width: 900px) 37vw, 72vw" />
              </div>
              <span className={s.heroHinge} aria-hidden="true" />
              <div className={s.heroDeck} aria-hidden="true">
                <span className={s.heroKeyboard} />
                <span className={s.heroTrackpad} />
              </div>
            </div>
            <HeroWindow solution={heroProjects[0]} className={s.heroPresence}
              sizes="(min-width: 1200px) 255px, (min-width: 900px) 19vw, 34vw" />
            <HeroWindow solution={heroProjects[1]} className={s.heroCommercial}
              sizes="(min-width: 1200px) 200px, (min-width: 900px) 15vw, 29vw" />
          </div>
        </div>
      </div>
      <figcaption>
        <span className={s.label}>Concepto visual / 03</span>
        <button className={s.motionControl} type="button" aria-label={paused ? "Reanudar balanceo" : "Pausar balanceo"}
          onClick={() => { resetTilt(); setPaused(!paused); }}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      </figcaption>
    </figure>
  );
}
