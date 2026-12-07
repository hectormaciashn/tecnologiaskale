import Link from "next/link";
import { Logo } from "./logo";
import { legalNav, site } from "@/lib/site";
import { solutions } from "@/lib/solutions";
import { CookieSettingsButton } from "./cookie-consent";

// Pages are prerendered at build time, so the year updates with each deploy.
const YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy text-on-navy-muted" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Link href="/" aria-label="Skale Mundi, inicio" className="inline-block">
            <Logo tone="light" />
          </Link>
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed">
            Ciberseguridad e infraestructura TI para empresas que no pueden detenerse.
          </p>
          <a href={`mailto:${site.email}`} className="mt-5 inline-block text-[0.9375rem] text-white hover:text-cyan">
            {site.email}
          </a>
        </div>

        <nav aria-label="Soluciones" className="md:col-span-3 md:col-start-6">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-white">Soluciones</h2>
          <ul className="mt-4 space-y-1">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/soluciones/${s.slug}`} className="inline-block py-1.5 text-[0.9375rem] hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Empresa" className="md:col-span-2">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-white">Empresa</h2>
          <ul className="mt-4 space-y-1">
            <li>
              <Link href="/nosotros" className="inline-block py-1.5 text-[0.9375rem] hover:text-white">
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="inline-block py-1.5 text-[0.9375rem] hover:text-white">
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal" className="md:col-span-2">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-white">Legal</h2>
          <ul className="mt-4 space-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 text-[0.9375rem] hover:text-white">
                  {l.label.replace("Política de ", "").replace(/^./, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="inline-block py-1.5 text-left text-[0.9375rem] hover:text-white" />
            </li>
          </ul>
        </nav>
      </div>
      <div aria-hidden="true" className="container-site overflow-hidden select-none">
        <p className="translate-y-[18%] text-center font-display text-[16vw] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)] lg:text-[11.5rem]">
          SKALE MUNDI
        </p>
      </div>
      <div className="relative border-t border-navy-line bg-navy">
        <div className="container-site flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {YEAR} {site.legalName}. Todos los derechos reservados.
          </p>
          <p>{site.country}</p>
        </div>
      </div>
    </footer>
  );
}
