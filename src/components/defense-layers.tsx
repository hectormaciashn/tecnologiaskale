"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./logo";

const layers = [
  {
    name: "Perímetro",
    text: "Firewall de nueva generación, filtrado web y prevención de intrusiones en el borde de su red.",
    href: "/soluciones/redes-empresariales",
    link: "Redes empresariales",
  },
  {
    name: "Red interna",
    text: "Segmentación por zonas y VPN, para que un incidente en un área no alcance a las demás.",
    href: "/soluciones/redes-empresariales",
    link: "Redes empresariales",
  },
  {
    name: "Endpoints",
    text: "Detección y respuesta en cada equipo y servidor, con aislamiento inmediato ante una amenaza.",
    href: "/soluciones/ciberseguridad",
    link: "Ciberseguridad",
  },
  {
    name: "Identidades",
    text: "Autenticación multifactor y privilegios mínimos: cada persona accede solo a lo que necesita.",
    href: "/soluciones/ciberseguridad",
    link: "Ciberseguridad",
  },
  {
    name: "Datos",
    text: "Cifrado, copias inmutables y recuperación probada para la información que sostiene su negocio.",
    href: "/soluciones/backup-recovery",
    link: "Backup & Recovery",
  },
];

const S = 480;
const STEP = 44;

export function DefenseLayers() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-x-16">
      {/* Diagram: sticky on every viewport so the layers light up as the list scrolls */}
      <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-10 -mx-5 bg-navy/95 px-5 py-5 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:top-28 lg:order-2 lg:mx-0 lg:self-start lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto block h-auto w-full max-w-[13.5rem] sm:max-w-[20rem] lg:max-w-[30rem]" role="img" aria-label={`Capa activa: ${layers[active].name}`}>
          {layers.map((l, i) => {
            const inset = 20 + i * STEP;
            const size = S - inset * 2;
            const on = i === active;
            const passed = i < active;
            return (
              <g key={l.name}>
                <rect
                  x={inset}
                  y={inset}
                  width={size}
                  height={size}
                  rx={30 - i * 4}
                  fill={on ? "rgba(22,184,196,0.08)" : "rgba(255,255,255,0.012)"}
                  stroke={on ? "#16b8c4" : passed ? "rgba(22,184,196,0.35)" : "rgba(255,255,255,0.12)"}
                  strokeWidth={on ? 1.75 : 1}
                  style={{ transition: "fill .6s ease, stroke .6s ease" }}
                />
                <text
                  x={i === layers.length - 1 ? S / 2 : inset + 16}
                  y={i === layers.length - 1 ? inset + size + 20 : inset + 26}
                  textAnchor={i === layers.length - 1 ? "middle" : "start"}
                  fontSize="13"
                  fontFamily="var(--font-inter)"
                  fill={on ? "#ffffff" : "rgba(255,255,255,0.38)"}
                  style={{ transition: "fill .6s ease" }}
                >
                  {l.name}
                </text>
              </g>
            );
          })}
          {/* Ping on the active layer (re-keyed to restart) */}
          <rect
            key={active}
            x={20 + active * STEP}
            y={20 + active * STEP}
            width={S - (20 + active * STEP) * 2}
            height={S - (20 + active * STEP) * 2}
            rx={30 - active * 4}
            fill="none"
            stroke="#16b8c4"
            style={{ animation: "layer-ping 1.2s var(--ease-out-expo) both" }}
          />
        </svg>
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 sm:h-12 sm:w-12 lg:h-16 lg:w-16">
          <LogoMark tone="light" className="h-full w-full" />
        </div>
      </div>

      <ol className="relative lg:order-1">
        {layers.map((l, i) => (
          <li
            key={l.name}
            ref={(el) => {
              items.current[i] = el;
            }}
            data-index={i}
            className={`flex min-h-[46vh] flex-col justify-center border-l py-10 pl-6 transition-[opacity,border-color] duration-500 md:pl-10 lg:min-h-[52vh] ${
              i === active ? "border-cyan opacity-100" : "border-white/10 opacity-45"
            }`}
          >
            <p className="font-display text-sm font-semibold text-cyan">Capa {i + 1}</p>
            <h3 className="mt-2 text-heading-sm font-semibold">{l.name}</h3>
            <p className="mt-3 max-w-md text-lead text-on-navy-muted">{l.text}</p>
            <Link href={l.href} className="mt-5 inline-flex w-fit text-[0.9375rem] font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-cyan">
              {l.link}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
