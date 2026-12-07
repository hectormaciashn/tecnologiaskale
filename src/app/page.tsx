import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import { HeroOrbit } from "@/components/hero-orbit";
import { CapabilityMarquee } from "@/components/marquee";
import { DefenseLayers } from "@/components/defense-layers";
import { CtaBand } from "@/components/cta-band";
import { IconOrb } from "@/components/icon-orb";
import { SplitWords } from "@/components/split-words";
import {
  ChevronRightIcon,
  DocIcon,
  NetworkIcon,
  PulseIcon,
  ServerIcon,
  ShieldIcon,
  solutionIcons,
} from "@/components/icons";
import { getSolution, type SolutionSlug } from "@/lib/solutions";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const pillars: {
  title: string;
  text: string;
  badge: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  slugs: SolutionSlug[];
}[] = [
  {
    title: "Protección",
    text: "Cerramos el paso a las amenazas en cada capa: la red, los equipos, las cuentas y la información.",
    badge: "Protegido",
    icon: ShieldIcon,
    slugs: ["ciberseguridad", "redes-empresariales"],
  },
  {
    title: "Continuidad",
    text: "Mantenemos su operación en marcha con infraestructura estable y respaldos que se pueden restaurar.",
    badge: "Disponible",
    icon: ServerIcon,
    slugs: ["infraestructura-ti", "backup-recovery"],
  },
];

const steps = [
  { title: "Diagnóstico", text: "Revisamos su entorno y entregamos un informe claro de riesgos y prioridades." },
  { title: "Diseño", text: "Proponemos una arquitectura por etapas, con alcance, plazos y costos definidos." },
  { title: "Implementación", text: "Ejecutamos en ventanas acordadas, con pruebas y documentación de cada cambio." },
  { title: "Operación", text: "Administramos, supervisamos y mejoramos su plataforma bajo un acuerdo de servicio." },
];

const principles = [
  {
    icon: NetworkIcon,
    title: "Visión integral",
    text: "Seguridad, infraestructura, redes y respaldos se diseñan juntos, no como proyectos aislados.",
  },
  {
    icon: PulseIcon,
    title: "Recomendaciones con fundamento",
    text: "Cada propuesta llega con su razón técnica y su costo. No recomendamos lo que no necesita.",
  },
  {
    icon: DocIcon,
    title: "Todo queda documentado",
    text: "Diagramas, configuraciones y procedimientos quedan en su poder, no en la memoria de un técnico.",
  },
  {
    icon: ShieldIcon,
    title: "Acompañamiento continuo",
    text: "Después de implementar seguimos a su lado con soporte, mantenimiento y mejora continua.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-dark under-header" aria-labelledby="hero-title">
        <div className="hero-glow top-[38%] left-1/2 h-[44rem] w-[44rem] -translate-x-1/2" aria-hidden="true" />
        <div className="container-site pt-12 text-center md:pt-20">
          <h1 id="hero-title" className="mx-auto max-w-4xl text-display">
            <SplitWords text="Ciberseguridad e infraestructura TI" className="font-bold" />{" "}
            <SplitWords text="para empresas que no pueden detenerse." className="font-normal text-white/80" start={4} />
          </h1>
          <p className="rise mx-auto mt-6 max-w-2xl text-lead text-on-navy-muted" style={d(500)}>
            Diseñamos, implementamos y administramos la protección, los servidores, las redes y los respaldos de su
            organización. Un solo equipo responsable de que todo funcione.
          </p>
          <div className="rise mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={d(620)}>
            <Link href="/contacto" className="btn-accent">
              Solicitar diagnóstico
            </Link>
            <Link href="/soluciones" className="btn-ghost-light">
              Ver soluciones
            </Link>
          </div>
          <div className="rise mt-6 pb-6 md:mt-4" style={d(760)}>
            <HeroOrbit />
          </div>
        </div>
        <CapabilityMarquee />
      </section>

      {/* Solutions as comparison cards */}
      <section className="section bg-tint" aria-labelledby="soluciones-title">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="soluciones-title" data-reveal className="text-heading-lg">
              <span className="font-bold">Cuatro soluciones,</span> <span className="font-normal">una sola arquitectura.</span>
            </h2>
            <p data-reveal style={d(100)} className="mx-auto mt-5 max-w-xl text-lead text-ink-muted">
              Cada solución funciona por sí sola, pero rinde más cuando se diseña junto a las demás.
            </p>
          </div>

          <div className="mt-14 grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
            {pillars.map((p, idx) => (
              <PillarCard key={p.title} pillar={p} delay={idx * 140} order={idx === 0 ? "lg:order-1" : "lg:order-3"} />
            ))}
            <div className="flex items-center justify-center lg:order-2 lg:flex-col" data-reveal="fade" style={d(260)}>
              <span aria-hidden="true" className="h-6 w-px bg-tint-line lg:h-px lg:w-8" />
              <span className="rounded-md border border-tint-line bg-white px-3.5 py-1.5 text-sm font-medium whitespace-nowrap text-ink shadow-sm">
                Un solo equipo
              </span>
              <span aria-hidden="true" className="h-6 w-px bg-tint-line lg:h-px lg:w-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Defense in depth */}
      <section className="hero-dark py-16 md:py-24" aria-labelledby="capas-title">
        <div className="hero-glow top-1/3 -left-40 h-[32rem] w-[32rem]" aria-hidden="true" />
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="capas-title" data-reveal className="text-heading-lg">
              <span className="font-bold">Seguridad por capas.</span>{" "}
              <span className="font-normal text-white/80">Ninguna barrera sola es suficiente.</span>
            </h2>
            <p data-reveal style={d(100)} className="mx-auto mt-5 max-w-xl text-lead text-on-navy-muted">
              Un atacante que supera una capa se encuentra con la siguiente. Así diseñamos la protección de cada cliente.
            </p>
          </div>
          <div className="mt-10 lg:mt-6">
            <DefenseLayers />
          </div>
        </div>
      </section>

      {/* Process: split with gradient page-fan visual */}
      <section className="section bg-light" aria-labelledby="proceso-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="proceso-title" data-reveal className="text-heading-lg">
              <span className="font-bold">Un método claro,</span>{" "}
              <span className="font-normal">del diagnóstico a la operación diaria.</span>
            </h2>
            <p data-reveal style={d(100)} className="mt-5 max-w-md text-lead text-ink-muted">
              Sin sorpresas: sabe qué haremos, cuándo y cuánto cuesta antes de empezar. Y después, seguimos a su lado.
            </p>
            <div data-reveal style={d(180)} className="mt-8">
              <Link href="/contacto" className="btn-outline">
                Empezar con un diagnóstico
              </Link>
            </div>
          </div>

          <div data-reveal="fade" className="relative px-2 py-6 sm:px-6">
            <div aria-hidden="true" className="absolute inset-x-10 top-0 bottom-12 -rotate-6 rounded-md bg-gradient-to-br from-milan/25 to-navy/10" />
            <div aria-hidden="true" className="absolute inset-x-6 top-3 bottom-8 -rotate-3 rounded-md bg-gradient-to-br from-milan/45 to-navy/25" />
            <div className="relative overflow-hidden rounded-md p-6 shadow-panel sm:p-8" style={{ background: "linear-gradient(110deg, #101c32 0%, #1b365d 100%)" }}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-10 left-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-cyan/25 to-transparent motion-safe:animate-[sheen_5.5s_ease-in-out_infinite]"
              />
              <ol className="relative space-y-1">
                {steps.map((s, i) => (
                  <li key={s.title} data-reveal style={d(150 + i * 140)} className="flex gap-4 rounded-md p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan/60 font-display text-sm font-semibold text-cyan">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                      <p className="mt-1 text-[0.9375rem] text-on-navy-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section bg-tint" aria-labelledby="porque-title">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="porque-title" data-reveal className="text-heading-lg">
              <span className="font-bold">Un responsable</span>{" "}
              <span className="font-normal">para toda su tecnología crítica.</span>
            </h2>
            <p data-reveal style={d(100)} className="mx-auto mt-5 max-w-xl text-lead text-ink-muted">
              Cuando cada área depende de un proveedor distinto, los problemas caen en medio. Nosotros respondemos por el
              conjunto.
            </p>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                style={d(i * 110)}
                className="spotlight overflow-hidden rounded-md border border-tint-line bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-panel"
              >
                <IconOrb icon={p.icon} size="sm" />
                <h3 className="mt-6 text-subheading font-semibold">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function PillarCard({
  pillar,
  delay,
  order,
}: {
  pillar: (typeof pillars)[number];
  delay: number;
  order: string;
}) {
  return (
    <article
      data-reveal
      style={d(delay)}
      className={`spotlight flex h-full flex-col overflow-hidden rounded-md border border-tint-line bg-white p-6 shadow-sm md:p-8 ${order}`}
    >
      <div className="flex items-start justify-between gap-4">
        <IconOrb icon={pillar.icon} size="lg" />
        <span className="inline-flex items-center gap-2 rounded-md bg-light px-2.5 py-1 font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-muted uppercase">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan motion-safe:animate-[status-pulse_2.4s_ease-out_infinite]" />
          {pillar.badge}
        </span>
      </div>
      <h3 className="mt-8 text-heading-sm font-semibold">{pillar.title}</h3>
      <p className="mt-2 text-ink-muted">{pillar.text}</p>
      <ul className="mt-6 divide-y divide-line border-t border-line">
        {pillar.slugs.map((slug) => {
          const s = getSolution(slug)!;
          const Icon = solutionIcons[slug];
          return (
            <li key={slug}>
              <Link href={`/soluciones/${slug}`} className="group flex items-center gap-4 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-tint text-milan transition-colors group-hover:bg-milan group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink group-hover:text-milan">{s.name}</span>
                  <span className="block text-sm text-ink-muted">{s.summary}</span>
                </span>
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-ink-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-milan" />
              </Link>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
