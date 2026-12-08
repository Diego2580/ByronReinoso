"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import s from "./homeServiceVisual.module.css";

export function HomeServiceMotion({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const card = target as HTMLElement;
        card.dataset.inView = String(isIntersecting);
        if (isIntersecting) card.dataset.revealed = "true";
      }
    }, { threshold: 0.08 });
    root.current.querySelectorAll("[data-home-service]").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={root} data-service-motion={paused ? "paused" : "running"}>
      {children}
      <button className={s.pause} type="button" onClick={() => setPaused((value) => !value)}>
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        {paused ? "Reanudar animaciones" : "Pausar animaciones"}
      </button>
    </div>
  );
}

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
  const scene = event.currentTarget;
  if (scene.closest('[data-service-motion="paused"]')) return;
  const { left, top, width, height } = scene.getBoundingClientRect();
  scene.style.setProperty("--pointer-y", `${((event.clientX - left) / width - .5) * 12}deg`);
  scene.style.setProperty("--pointer-x", `${(.5 - (event.clientY - top) / height) * 10}deg`);
}

function resetPointer(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--pointer-x");
  event.currentTarget.style.removeProperty("--pointer-y");
}

const showcases = [
  { variant: s.presence, image: "/solutions/home/presencia.webp" },
  { variant: s.commercial, image: "/solutions/home/comercial.webp" },
  { variant: s.experience, image: "/solutions/home/experiencia.webp" },
];

export function HomeServiceVisual({ index }: { index: number }) {
  const { variant, image } = showcases[index];

  return (
    <figure className={`${s.figure} ${variant}`}>
      <div className={s.stage} onPointerMove={trackPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer} aria-hidden="true">
        <div className={s.camera}>
          <div className={s.artwork}>
            <Image src={image} alt="" fill sizes="(min-width: 960px) 490px, (min-width: 768px) 47vw, 88vw" />
          </div>
        </div>
      </div>
      <figcaption className={s.caption}>Demostración conceptual</figcaption>
    </figure>
  );
}
