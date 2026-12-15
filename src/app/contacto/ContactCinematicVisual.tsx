"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import s from "./contactCinematic.module.css";

const assets = "/contacto/cinematic/";
const sequence = ["human.webp", "robot.webp", "transition.webp"];
const lightPath = "M98 252C133 307 267 293 369 241S486 125 440 104C426 98 402 98 379 102";

export function ContactCinematicVisual() {
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduced, setReduced] = useState(true);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(media.matches);
    const updateVisibility = () => setTabVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || reduced || ready || unavailable) return;
    let active = true;

    Promise.all(sequence.map((name) => {
      const image = new Image();
      image.src = assets + name;
      return image.decode();
    })).then(() => {
      if (active) setReady(true);
    }).catch(() => {
      if (active) setUnavailable(true);
    });
    return () => { active = false; };
  }, [seen, reduced, ready, unavailable]);

  const animated = ready && !reduced;

  return (
    <div className={s.visual} data-playing={inView && tabVisible && !paused} data-preparing={!ready && !unavailable}>
      <div className={s.stage} ref={stage} role="img" aria-label="Una mano humana y una mano robótica se estrechan.">
        <div className={s.poster} aria-hidden="true" />
        <noscript><div className={s.noScript} aria-hidden="true" /></noscript>
        <div className={s.preparing} aria-hidden="true">
          <div className={s.human} />
          <div className={s.robot} />
        </div>
        {animated && (
          <div className={s.take} aria-hidden="true">
            <div className={s.opening}>
              <div className={s.human} />
              <div className={s.robot} />
            </div>
            <div className={s.atlas} />
            <div className={s.glow} />
            <svg className={s.light} viewBox="0 0 560 374" fill="none">
              <path className={s.trace} d={lightPath} pathLength="1" />
              <path className={s.sweep} d={lightPath} pathLength="1" />
            </svg>
          </div>
        )}
      </div>
      {animated && (
        <button className={s.motionControl} type="button" onClick={() => setPaused((value) => !value)}>
          <span className={s.touchCue} aria-hidden="true">{paused ? <Play size={15} /> : <Pause size={15} />}</span>
          <span className={s.motionLabel}>{paused ? "Reanudar cinemática" : "Detener cinemática"}</span>
        </button>
      )}
    </div>
  );
}
