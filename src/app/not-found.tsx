import type { Metadata } from "next";
import Link from "next/link";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="hero-dark under-header">
      <div className="hero-glow top-0 right-0 h-[30rem] w-[30rem]" aria-hidden="true" />
      <div className="container-site max-w-3xl py-24 md:py-32">
        <p className="rise font-display text-sm font-semibold text-cyan">Error 404</p>
        <h1 className="rise mt-3 text-heading-lg" style={{ "--d": "80ms" } as React.CSSProperties}>
          <span className="font-bold">Esta página no existe</span>{" "}
          <span className="font-normal text-white/80">o cambió de dirección.</span>
        </h1>
        <p className="rise mt-6 text-lead" style={{ "--d": "160ms" } as React.CSSProperties}>
          Revise la dirección o continúe desde alguna de estas páginas.
        </p>
        <ul className="rise mt-8 grid gap-2 sm:grid-cols-2" style={{ "--d": "240ms" } as React.CSSProperties}>
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/soluciones/${s.slug}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-cyan">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="btn-accent rise mt-10" style={{ "--d": "320ms" } as React.CSSProperties}>
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
