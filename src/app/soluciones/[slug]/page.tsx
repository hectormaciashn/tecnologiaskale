import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { PageHero } from "@/components/page-hero";
import { IconOrb } from "@/components/icon-orb";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { ChevronRightIcon, solutionIcons } from "@/components/icons";
import { getSolution, solutions } from "@/lib/solutions";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

// Only the four known solutions exist: any other slug returns a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/soluciones/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    path: `/soluciones/${s.slug}`,
  });
}

export default async function SolutionPage({ params }: PageProps<"/soluciones/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  const Icon = solutionIcons[s.slug];
  const others = solutions.filter((o) => o.slug !== s.slug);
  const url = `${site.url}/soluciones/${s.slug}`;

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/soluciones", label: "Soluciones" },
          { href: `/soluciones/${s.slug}`, label: s.name },
        ]}
        title={s.headline}
        intro={s.intro}
        visual={<IconOrb icon={Icon} size="lg" />}
        aside={
          <aside
            aria-labelledby="escenarios-title"
            className="rounded-md border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm md:p-7"
          >
            <h2 id="escenarios-title" className="font-display text-base font-semibold">
              Es para usted si
            </h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              {s.scenarios.map((sc) => (
                <li key={sc} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-cyan" />
                  {sc}
                </li>
              ))}
            </ul>
          </aside>
        }
      >
        <Link href={`/contacto?solucion=${s.slug}`} className="btn-accent">
          Hablar sobre {s.name}
        </Link>
      </PageHero>

      <section className="section bg-tint" aria-labelledby="incluye-title">
        <div className="container-site">
          <h2 id="incluye-title" data-reveal className="text-heading-lg">
            <span className="font-bold">Qué incluye</span>{" "}
            <span className="font-normal">este servicio</span>
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.capabilities.map((c, i) => (
              <li
                key={c.title}
                data-reveal
                style={{ "--d": `${(i % 3) * 110}ms` } as CSSProperties}
                className="spotlight overflow-hidden rounded-md border border-tint-line bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-panel md:p-7"
              >
                <span aria-hidden="true" className="block h-0.5 w-8 rounded-full bg-cyan" />
                <h3 className="mt-5 text-subheading font-semibold">{c.title}</h3>
                <p className="mt-3 text-ink-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-light" aria-labelledby="faq-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 id="faq-title" data-reveal className="text-heading-lg lg:col-span-4">
            <span className="font-bold">Preguntas</span> <span className="font-normal">frecuentes</span>
          </h2>
          <div data-reveal style={{ "--d": "120ms" } as CSSProperties} className="space-y-3 lg:col-span-8">
            {s.faqs.map((f) => (
              <details key={f.q} className="group rounded-md border border-line bg-white px-5 open:shadow-sm md:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="relative h-4 w-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-4 before:bg-ink after:absolute after:top-0 after:left-1/2 after:h-4 after:w-px after:bg-ink after:transition-transform after:duration-300 group-open:after:scale-y-0"
                  />
                </summary>
                <p className="pb-5 text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-tint" aria-labelledby="otras-title">
        <div className="container-site">
          <h2 id="otras-title" data-reveal className="text-heading font-semibold">
            Otras soluciones
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((o, i) => {
              const OIcon = solutionIcons[o.slug];
              return (
                <li key={o.slug} data-reveal style={{ "--d": `${i * 110}ms` } as CSSProperties}>
                  <Link
                    href={`/soluciones/${o.slug}`}
                    className="spotlight group flex h-full items-center gap-4 overflow-hidden rounded-md border border-tint-line bg-white p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-panel"
                  >
                    <IconOrb icon={OIcon} size="sm" />
                    <span className="flex-1">
                      <span className="block font-semibold group-hover:text-milan">{o.name}</span>
                      <span className="mt-0.5 block text-[0.9375rem] text-ink-muted">{o.summary}</span>
                    </span>
                    <ChevronRightIcon className="h-5 w-5 shrink-0 text-ink-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-milan" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand title={["¿Quiere evaluar", `su ${s.name.toLowerCase()}?`]} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: s.name,
            serviceType: s.name,
            description: s.metaDescription,
            url,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: { "@type": "Country", name: "Honduras" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: s.name,
              itemListElement: s.capabilities.map((c) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: c.title, description: c.text },
              })),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: s.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
    </>
  );
}
