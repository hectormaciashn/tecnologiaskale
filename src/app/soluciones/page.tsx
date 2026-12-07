import type { Metadata, } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { IconOrb } from "@/components/icon-orb";
import { ChevronRightIcon, solutionIcons } from "@/components/icons";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = pageMetadata({
  title: "Soluciones de ciberseguridad e infraestructura TI",
  description:
    "Ciberseguridad, infraestructura TI, backup y recuperación, y redes empresariales. Conozca cómo protegemos y sostenemos la operación de empresas en Honduras.",
  path: "/soluciones",
});

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function SolucionesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/soluciones", label: "Soluciones" }]}
        title={["Soluciones", "para proteger y sostener su operación."]}
        intro="Trabajamos en cuatro áreas que se complementan. Puede empezar por una y crecer hacia las demás con la misma arquitectura y el mismo equipo."
      />

      <section className="section bg-tint" aria-label="Listado de soluciones">
        <div className="container-site">
          <ul className="grid gap-4 md:grid-cols-2">
            {solutions.map((s, i) => {
              const Icon = solutionIcons[s.slug];
              return (
                <li key={s.slug} data-reveal style={d((i % 2) * 120)}>
                  <Link
                    href={`/soluciones/${s.slug}`}
                    className="spotlight group flex h-full flex-col overflow-hidden rounded-md border border-tint-line bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-panel md:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <IconOrb icon={Icon} size="md" />
                      <ChevronRightIcon className="mt-2 h-5 w-5 text-ink-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-milan" />
                    </div>
                    <h2 className="mt-7 text-heading-sm font-semibold group-hover:text-milan">{s.name}</h2>
                    <p className="mt-1 font-medium text-ink-muted">{s.summary}</p>
                    <p className="mt-4 text-ink-muted">{s.intro}</p>
                    <ul className="mt-6 grid gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.9375rem] sm:grid-cols-2">
                      {s.capabilities.map((c) => (
                        <li key={c.title} className="flex gap-2.5 text-ink">
                          <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-cyan" />
                          {c.title}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
