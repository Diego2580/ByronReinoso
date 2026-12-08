"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolio } from "./portfolio";
import s from "./portfolio.module.css";

const formatNumber = (index: number) => String(index + 1).padStart(2, "0");

export function ProjectsExplorer() {
  const [active, setActive] = useState(0);
  const project = portfolio[active];
  const move = (offset: number) => setActive((index) => (index + offset + portfolio.length) % portfolio.length);

  return (
    <>
      <section className={s.gallery} aria-labelledby="index-title">
        <div className={s.inner}>
          <p className={s.label}>02 / ÍNDICE</p>
          <h2 id="index-title">Cinco formas de estar en la web.</h2>
          <ul className={s.index}>
            {portfolio.map((item, index) => (
              <li key={item.id}>
                <a href="#exploracion" aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)}>
                  <span className={s.indexImage}>
                    <Image src={item.image} alt="" fill sizes="(min-width: 1360px) 240px, (min-width: 1024px) 18vw, (min-width: 640px) 29vw, 44vw" />
                  </span>
                  <span className={s.indexMeta}>
                    <span className={s.label}>{formatNumber(index)} / {item.category.split(" / ")[0]}</span>
                    <span className={s.indexTitle}>{item.title}<ArrowUpRight size={16} aria-hidden="true" /></span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="exploracion" tabIndex={-1} className={s.explorer} aria-labelledby="project-title">
        <div className={s.inner}>
          <div className={s.explorerBar}>
            <p className={s.label}>03 / EXPLORACIÓN</p>
            <div className={s.controls}>
              <button type="button" aria-label="Proyecto anterior" onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
              <span className={s.label} role="status">{formatNumber(active)} / {formatNumber(portfolio.length - 1)}</span>
              <button type="button" aria-label="Proyecto siguiente" onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
          <div className={s.exploration}>
            <div className={s.projectCopy}>
              <p className={s.label}>{project.category}</p>
              <h2 id="project-title" aria-live="polite">{project.title}</h2>
              <p>{project.description}</p>
              <p className={s.direction}>{project.direction}</p>
              <ul className={s.tags}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
            <div className={s.board} key={project.id}>
              <figure className={s.mainPiece}>
                <div className={s.mainImage}><Image src={project.image} alt={`Mockup web conceptual de ${project.title}`} fill sizes="(min-width: 1900px) 1050px, (min-width: 1024px) 53vw, 92vw" /></div>
                <figcaption className={s.label}>Vista general</figcaption>
              </figure>
              <figure className={s.cropPiece}>
                <div className={s.crop}><Image src={`/projects/details/${project.id}-interfaz.webp`} alt="" fill sizes="(min-width: 1024px) 23vw, 55vw" /></div>
                <figcaption className={s.label}>{project.captions[0]}</figcaption>
              </figure>
              <figure className={s.cropPiece}>
                <div className={s.crop}><Image src={`/projects/details/${project.id}-visual.webp`} alt="" fill sizes="(min-width: 1024px) 23vw, 49vw" /></div>
                <figcaption className={s.label}>{project.captions[1]}</figcaption>
              </figure>
              <div className={s.typePiece}>
                <span className={s.label}>Concepto / {formatNumber(active)}</span>
                <span>{project.title}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
