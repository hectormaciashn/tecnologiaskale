import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { IconOrb } from "@/components/icon-orb";
import { DocIcon, FingerprintIcon, KeyIcon, PulseIcon } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Nosotros",
  description:
    "Skale Mundi es una empresa hondureña de ciberseguridad e infraestructura TI. Conozca cómo trabajamos y qué nos guía al proteger la operación de nuestros clientes.",
  path: "/nosotros",
});

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const values = [
  {
    icon: PulseIcon,
    title: "Claridad",
    text: "Explicamos los riesgos y las opciones en lenguaje de negocio. Usted decide con información completa, no con miedo.",
  },
  {
    icon: DocIcon,
    title: "Rigor técnico",
    text: "Diseñamos sobre buenas prácticas reconocidas y documentamos cada decisión, para que cualquier especialista pueda entenderla.",
  },
  {
    icon: KeyIcon,
    title: "Responsabilidad",
    text: "Respondemos por lo que implementamos. Si algo falla, lo resolvemos y explicamos qué cambió para que no se repita.",
  },
  {
    icon: FingerprintIcon,
    title: "Confidencialidad",
    text: "Tratamos la información de su organización con el mismo cuidado que le pedimos tener a su equipo.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/nosotros", label: "Nosotros" }]}
        title={["Tecnología que sostiene empresas,", "no solo proyectos que se entregan."]}
      />

      <section className="section bg-tint" aria-labelledby="historia-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 id="historia-title" data-reveal className="text-heading-lg lg:col-span-5">
            <span className="font-bold">Por qué</span> <span className="font-normal">existimos</span>
          </h2>
          <div className="space-y-6 lg:col-span-7">
            <p data-reveal style={d(80)} className="text-lead text-ink-muted">
              Skale Mundi nace para resolver un problema común en las empresas: la seguridad, los servidores, las redes y
              los respaldos suelen quedar en manos de proveedores distintos que no se coordinan entre sí.
            </p>
            <p data-reveal style={d(160)} className="text-lead text-ink-muted">
              Nuestro trabajo es mirar el conjunto. Diseñamos una arquitectura coherente, la implementamos con orden y la
              acompañamos en el tiempo, para que su equipo se enfoque en su negocio y no en la tecnología.
            </p>
          </div>
        </div>
      </section>

      <section className="hero-dark py-20 md:py-28" aria-labelledby="mision-title">
        <div className="hero-glow top-0 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2" aria-hidden="true" />
        <div className="container-site max-w-4xl text-center">
          <h2 id="mision-title" data-reveal className="font-display text-sm font-semibold tracking-normal text-cyan">
            Nuestra misión
          </h2>
          <p data-reveal style={d(100)} className="mt-6 font-display text-heading font-normal text-white">
            Proteger y mantener en funcionamiento la tecnología crítica de las organizaciones, con soluciones que se
            entienden, se documentan y se pueden sostener en el tiempo.
          </p>
        </div>
      </section>

      <section className="section bg-light" aria-labelledby="valores-title">
        <div className="container-site">
          <h2 id="valores-title" data-reveal className="text-center text-heading-lg">
            <span className="font-bold">Lo que</span> <span className="font-normal">nos guía</span>
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <li
                key={v.title}
                data-reveal
                style={d((i % 2) * 120)}
                className="spotlight flex gap-5 overflow-hidden rounded-md border border-line bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-panel md:p-8"
              >
                <IconOrb icon={v.icon} size="sm" />
                <div>
                  <h3 className="text-subheading font-semibold">{v.title}</h3>
                  <p className="mt-2 text-ink-muted">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={["Conozcámonos.", "Treinta minutos bastan."]}
        text="Una conversación corta basta para entender su situación y decirle cómo podemos ayudar."
      />
    </>
  );
}
