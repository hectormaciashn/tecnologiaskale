import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "./breadcrumbs";
import { legalNav, site } from "@/lib/site";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = {
  href: string;
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
};

export function LegalPage({ href, title, intro, sections }: Props) {
  return (
    <section className="bg-light pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="container-site">
        <Breadcrumbs items={[{ href, label: title }]} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <nav aria-label="Contenido de la página" className="hidden lg:block">
                <p className="text-sm font-semibold text-ink">En esta página</p>
                <ol className="mt-4 space-y-2 border-l border-line text-sm">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-0.5 pl-4 text-ink-muted hover:border-milan hover:text-milan">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <nav aria-label="Documentos legales" className="mt-0 lg:mt-10">
                <p className="text-sm font-semibold text-ink">Documentos legales</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {legalNav.map((l) => (
                    <li key={l.href}>
                      {l.href === href ? (
                        <span aria-current="page" className="text-milan">
                          {l.label}
                        </span>
                      ) : (
                        <Link href={l.href} className="text-ink-muted hover:text-milan">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="order-1 lg:order-2 lg:col-span-9">
            <h1 className="text-heading-lg font-bold">{title}</h1>
            <p className="mt-4 text-sm text-ink-subtle">Última actualización: {site.legalUpdated}</p>
            <div className="prose-legal mt-8">
              <div className="text-lead">{intro}</div>
              {sections.map((s, i) => (
                <section key={s.id} aria-labelledby={s.id}>
                  <h2 id={s.id}>
                    {i + 1}. {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
