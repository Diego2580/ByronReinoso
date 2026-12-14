"use client";

import { useState, type FocusEvent, type ChangeEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import s from "./contact.module.css";

const solutions = ["Presencia", "Web Comercial", "Experiencia Digital", "Todavía no lo tengo claro"];

function ProjectField({ id, label, type, required = false }: { id: string; label: string; type: "text" | "email" | "textarea"; required?: boolean }) {
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  function validate(field: HTMLInputElement | HTMLTextAreaElement) {
    if (required && !field.value.trim()) setError("Completa este campo.");
    else if (field.validity.typeMismatch) setError("Introduce un correo válido, por ejemplo nombre@ejemplo.com.");
    else setError("");
  }

  const props = {
    id,
    required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setTouched(true);
      validate(event.currentTarget);
    },
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (touched) validate(event.currentTarget);
    },
  };

  return (
    <div className={s.field} data-wide={type === "textarea" || undefined}>
      <label htmlFor={id}>{label}</label>
      {type === "textarea" ? <textarea {...props} rows={4} /> : (
        <input {...props} type={type} autoComplete={id === "project-name" ? "name" : type === "email" ? "email" : "organization"} />
      )}
      <p className={s.error} id={`${id}-error`} aria-live="polite">{error}</p>
    </div>
  );
}

export function ProjectForm() {
  return (
    <form className={s.form} onSubmit={(event) => event.preventDefault()} aria-describedby="form-status">
      <fieldset className={s.options}>
        <legend>Tipo de proyecto</legend>
        <div className={s.optionGrid}>
          {solutions.map((solution) => (
            <label key={solution} className={s.option}>
              <input type="radio" name="solution" value={solution} required />
              <span>{solution}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={s.fields}>
        <ProjectField id="project-name" label="Nombre" type="text" required />
        <ProjectField id="project-email" label="Correo electrónico" type="email" required />
        <ProjectField id="project-business" label="Nombre del negocio (opcional)" type="text" />
        <ProjectField id="project-description" label="Descripción del proyecto" type="textarea" required />
      </div>
      <p className={s.note} id="form-status">El envío todavía no está disponible.</p>
      <button className={s.button} type="submit" disabled aria-describedby="form-status">Enviar proyecto <ArrowUpRight size={16} aria-hidden="true" /></button>
    </form>
  );
}
