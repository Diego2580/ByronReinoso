import Image from "next/image";
import type { Solution } from "./solutions";
import s from "./solutions.module.css";

export function SolutionPreview({ solution, sizes, eager = false, decorative = false }: {
  solution: Solution;
  sizes: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  return (
    <span className={s.preview}>
      <span className={s.browserBar} aria-hidden="true"><i /><i /><i /></span>
      <Image
        className={s.image}
        src={solution.image}
        alt={decorative ? "" : solution.alt}
        width={1440}
        height={960}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
      />
    </span>
  );
}
