"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SolutionPreview } from "./SolutionPreview";
import { solutions } from "./solutions";
import s from "./solutions.module.css";

function subscribeToHash(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

const count = solutions.length;
const wrap = (index: number) => (index + count) % count;

export function SolutionSelector({ children }: { children: ReactNode }) {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const initial = Math.max(0, solutions.findIndex(({ id }) => hash === `#${id}`));
  return <SolutionShowcase key={hash} initial={initial}>{children}</SolutionShowcase>;
}

function SolutionShowcase({ children, initial }: { children: ReactNode; initial: number }) {
  const [active, setActive] = useState(initial);
  const solution = solutions[active];
  const detail = useRef<HTMLElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null);
  const suppressClick = useRef(false);
  const move = (direction: number) => setActive((index) => wrap(index + direction));

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const pointer = gesture.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    if (!pointer.dragging) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(event.clientY - pointer.y)) return;
      pointer.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    const peek = Math.max(-54, Math.min(54, dx * .42));
    event.currentTarget.style.setProperty("--drag-offset", `${peek}px`);
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const pointer = gesture.current;
    if (!pointer || event.pointerId !== pointer.id) return;
    if (event.type === "lostpointercapture" && event.target !== event.currentTarget) return;
    if (pointer.dragging && event.type === "pointerup") {
      suppressClick.current = true;
      const dx = event.clientX - pointer.x;
      if (Math.abs(dx) >= 40) move(dx < 0 ? 1 : -1);
    }
    gesture.current = null;
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--drag-offset");
  }

  return (
    <>
      <section id="soluciones" className={s.section} aria-labelledby="solutions-showcase-title">
        <div className={s.inner}>
          <p className={s.label}>02 / SOLUCIONES</p>
          <h2 id="solutions-showcase-title">Tres formas de crecer</h2>
          <p className={s.intro}>Cada negocio necesita algo distinto de su web. Explora qué solución encaja con tu siguiente paso.</p>
          <div className={s.carousel} role="group" aria-roledescription="carrusel" aria-label="Soluciones">
            <div className={s.stage} onPointerDown={start} onPointerMove={drag} onPointerUp={finish}
              onPointerCancel={finish} onLostPointerCapture={finish}
              onClickCapture={(event) => {
                if (event.detail && suppressClick.current) {
                  suppressClick.current = false;
                  event.stopPropagation();
                }
              }}>
              <div className={s.covers}>
                {solutions.map((item, index) => {
                  const offset = wrap(index - active);
                  return (
                    <div key={item.id} className={s.cover} data-position={offset === 2 ? -1 : offset}>
                      <button id={item.id} type="button" className={s.coverButton} aria-pressed={index === active}
                        aria-label={`${item.number} / ${item.title}`} aria-controls="solution-detail"
                        onClick={() => {
                          setActive(index);
                          detail.current?.focus({ preventScroll: true });
                          detail.current?.scrollIntoView({ behavior: "instant" });
                        }}>
                        <span className={s.coverVisual}>
                          <SolutionPreview solution={item} decorative sizes="(min-width: 1300px) 610px, (min-width: 768px) 46vw, 68vw" />
                        </span>
                        <span className={s.coverCaption}>
                          <span className={s.label}>{item.number} / {item.goal}</span>
                          <span className={s.coverTitle}>{item.title}</span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={s.controls}>
              <button type="button" aria-label="Solución anterior" onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <span className={s.label} role="status">{solution.number} / 03</span>
              <button type="button" aria-label="Solución siguiente" onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </section>
      <section ref={detail} id="solution-detail" tabIndex={-1} className={`${s.section} ${s.detailSection}`} aria-labelledby="solution-detail-title">
        <div className={s.inner}>
          <p className={s.label}>03 / EN DETALLE</p>
          <h2 id="solution-detail-title">Explora la solución</h2>
          <div className={s.detail}>
            <div className={s.panelCopy}>
              {solutions.map((item, index) => (
                <div key={item.id} data-selected={index === active} aria-hidden={index !== active}>
                  <p className={s.label}>{item.number} / {item.goal}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <p className={s.audience}><strong>Pensada para.</strong> {item.detail}</p>
                  <ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                </div>
              ))}
            </div>
            <figure key={solution.id} className={s.activePreview}>
              <SolutionPreview solution={solution} sizes="(min-width: 1200px) 850px, (min-width: 800px) 61vw, 90vw" />
              <figcaption className={s.label}>Concepto visual / {solution.number}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <div className={s.closingSection}>
        <div className={s.inner}>{children}</div>
      </div>
    </>
  );
}
