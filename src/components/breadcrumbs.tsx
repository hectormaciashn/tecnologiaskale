import Link from "next/link";
import { JsonLd } from "./json-ld";
import { site } from "@/lib/site";

type Crumb = { href: string; label: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const light = tone === "light";
  const all = [{ href: "/", label: "Inicio" }, ...items];
  return (
    <>
      <nav aria-label="Ruta de navegación" className={`text-sm ${light ? "text-on-navy-muted" : "text-ink-muted"}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={light ? "text-white" : "text-ink"}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={light ? "hover:text-white" : "hover:text-milan"}>
                      {c.label}
                    </Link>
                    <span aria-hidden="true" className={light ? "text-white/25" : "text-line-strong"}>
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </>
  );
}
