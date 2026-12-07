import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";
import { SplitWords } from "./split-words";

type Props = {
  crumbs: { href: string; label: string }[];
  title: [string, string];
  intro?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  visual?: ReactNode;
};

/** Navy hero for inner pages: dot grid, slow glow, circuit traces and staggered entrance. */
export function PageHero({ crumbs, title, intro, children, aside, visual }: Props) {
  const firstCount = title[0].split(" ").length;
  return (
    <section className="hero-dark under-header">
      <div className="hero-glow -top-40 right-[-10%] h-[36rem] w-[36rem]" aria-hidden="true" />
      <HeroTraces />
      <div className="container-site relative pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="rise" style={{ "--d": "0ms" } as React.CSSProperties}>
          <Breadcrumbs items={crumbs} tone="light" />
        </div>
        <div className={`mt-10 grid gap-12 ${aside ? "lg:grid-cols-12 lg:gap-10" : ""}`}>
          <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
            {visual ? <div className="rise mb-8" style={{ "--d": "60ms" } as React.CSSProperties}>{visual}</div> : null}
            <h1 className="text-heading-lg">
              <SplitWords text={title[0]} className="font-bold" />{" "}
              <SplitWords text={title[1]} className="font-normal text-white/80" start={firstCount} />
            </h1>
            {intro ? (
              <div className="rise mt-6 max-w-2xl text-lead text-on-navy-muted" style={{ "--d": "380ms" } as React.CSSProperties}>
                {intro}
              </div>
            ) : null}
            {children ? (
              <div className="rise mt-8" style={{ "--d": "480ms" } as React.CSSProperties}>
                {children}
              </div>
            ) : null}
          </div>
          {aside ? (
            <div className="rise lg:col-span-5" style={{ "--d": "560ms" } as React.CSSProperties}>
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function HeroTraces() {
  return (
    <svg
      viewBox="0 0 520 360"
      className="pointer-events-none absolute right-0 bottom-0 hidden h-[22rem] w-auto opacity-60 md:block"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="rgba(22,184,196,0.35)" strokeWidth="1.25" strokeLinecap="round">
        <path d="M520 70H380l-40 40v120l-30 30H180" />
        <path d="M520 150H420l-30 30v180" />
        <path d="M520 250h-60l-30 30v80" />
      </g>
      <g fill="rgba(22,184,196,0.6)">
        <circle cx="180" cy="260" r="3.5" />
        <circle cx="340" cy="110" r="3" />
        <circle cx="390" cy="180" r="3" />
      </g>
      {["M520 70H380l-40 40v120l-30 30H180", "M520 150H420l-30 30v180", "M520 250h-60l-30 30v80"].map((d, i) => (
        <circle key={d} r="2.5" fill="#3fd3dd" className="packet">
          <animateMotion dur={`${5 + i}s`} begin={`${i * 1.3}s`} repeatCount="indefinite" path={d} />
        </circle>
      ))}
    </svg>
  );
}
