"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { ChevronDownIcon, CloseIcon, MenuIcon, solutionIcons } from "./icons";
import { solutions } from "@/lib/solutions";

const LIGHT_ROUTES = ["/terminos", "/privacidad", "/cookies"];

export function SiteHeader() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutions, setMobileSolutions] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaId = useId();
  const mobileId = useId();

  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  // Reset transient menus if the component is hidden by Activity.
  useLayoutEffect(() => () => closeAll(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  // Every page opens on a navy hero except the legal documents.
  const lightPage = LIGHT_ROUTES.includes(pathname);
  const onDark = !lightPage && !scrolled && !megaOpen && !mobileOpen;

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const navLink = (href: string) =>
    `inline-flex h-10 items-center rounded-md px-3 text-[0.9375rem] font-medium transition-colors ${
      onDark
        ? isActive(href)
          ? "text-white"
          : "text-white/75 hover:text-white"
        : isActive(href)
          ? "text-milan"
          : "text-ink hover:text-milan"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[border-color] duration-300 ${
        onDark ? "border-white/10" : scrolled || megaOpen || mobileOpen ? "border-line" : "border-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      {/* Blur lives on its own layer: backdrop-filter on <header> would trap the fixed mobile menu inside it. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-white transition-opacity duration-300 ${
          onDark ? "opacity-0" : "opacity-100"
        }`}
      />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="container-site flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" aria-label="Skale Mundi, inicio" onNavigate={closeAll} className="shrink-0">
          <Logo tone={onDark ? "light" : "dark"} />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li ref={megaRef} className="relative" onMouseEnter={openMega} onMouseLeave={scheduleClose}>
              <button
                type="button"
                className={`${navLink("/soluciones")} gap-1.5`}
                aria-expanded={megaOpen}
                aria-controls={megaId}
                onClick={() => setMegaOpen((v) => !v)}
              >
                Soluciones
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                id={megaId}
                inert={!megaOpen}
                className={`absolute top-full left-1/2 w-[44rem] -translate-x-[38%] pt-3 transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)] ${
                  megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
                }`}
              >
                <div className="grid grid-cols-[1fr_13rem] overflow-hidden rounded-md border border-line bg-white shadow-panel">
                  <ul className="grid grid-cols-2 gap-1 p-3">
                    {solutions.map((s) => {
                      const Icon = solutionIcons[s.slug];
                      return (
                        <li key={s.slug}>
                          <Link
                            href={`/soluciones/${s.slug}`}
                            onNavigate={closeAll}
                            className="group flex gap-3 rounded-md p-3 transition-colors hover:bg-light"
                          >
                            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-milan" />
                            <span>
                              <span className="block text-[0.9375rem] font-semibold text-ink">{s.name}</span>
                              <span className="mt-0.5 block text-sm leading-snug text-ink-muted">{s.summary}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="flex flex-col justify-between border-l border-line bg-light p-5">
                    <p className="text-sm leading-relaxed text-ink-muted">
                      Seguridad e infraestructura bajo un mismo equipo, con un solo responsable.
                    </p>
                    <Link href="/soluciones" onNavigate={closeAll} className="link-underline text-sm">
                      Ver todas las soluciones
                    </Link>
                  </div>
                </div>
              </div>
            </li>
            <li>
              <Link href="/nosotros" className={navLink("/nosotros")} onNavigate={closeAll}>
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/contacto" className={navLink("/contacto")} onNavigate={closeAll}>
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contacto" className={`${onDark ? "btn-accent" : "btn-dark"} hidden sm:inline-flex`} onNavigate={closeAll}>
            Hablar con un especialista
          </Link>
          <button
            type="button"
            className={`-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md lg:hidden ${onDark ? "text-white" : "text-ink"}`}
            aria-expanded={mobileOpen}
            aria-controls={mobileId}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id={mobileId}
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] animate-[sheet-in_0.35s_var(--ease-out-expo)] overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Principal móvil" className="container-site flex min-h-full flex-col py-4">
          <ul className="divide-y divide-line">
            <li>
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-left font-display text-lg font-semibold"
                aria-expanded={mobileSolutions}
                onClick={() => setMobileSolutions((v) => !v)}
              >
                Soluciones
                <ChevronDownIcon className={`h-5 w-5 transition-transform ${mobileSolutions ? "rotate-180" : ""}`} />
              </button>
              <ul hidden={!mobileSolutions} className="pb-3">
                {solutions.map((s) => {
                  const Icon = solutionIcons[s.slug];
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/soluciones/${s.slug}`}
                        onNavigate={closeAll}
                        className="flex items-start gap-3 rounded-md px-1 py-3 active:bg-light"
                      >
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-milan" />
                        <span>
                          <span className="block font-medium">{s.name}</span>
                          <span className="block text-sm text-ink-muted">{s.summary}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href="/soluciones" onNavigate={closeAll} className="link-underline mt-1 inline-block px-1 py-2 text-sm">
                    Ver todas las soluciones
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/nosotros" onNavigate={closeAll} className="block py-4 font-display text-lg font-semibold">
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/contacto" onNavigate={closeAll} className="block py-4 font-display text-lg font-semibold">
                Contacto
              </Link>
            </li>
          </ul>
          <div className="mt-auto pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <Link href="/contacto" onNavigate={closeAll} className="btn-primary w-full">
              Hablar con un especialista
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
