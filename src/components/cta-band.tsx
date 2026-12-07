import Link from "next/link";

type Props = {
  title?: [string, string];
  text?: string;
};

const left = ["M0 80h120l40 40v80", "M0 170h70l30 30v140", "M0 260h150l30-30"];
const right = ["M600 60H470l-40 40v90", "M600 150h-80l-30 30v170", "M600 250H440l-30 30"];

export function CtaBand({
  title = ["Hablemos", "de su operación."],
  text = "Cuéntenos qué necesita proteger o mejorar. Le respondemos con una propuesta de diagnóstico, sin compromiso.",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-milan" aria-labelledby="cta-title">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(60% 120% at 50% 0%, rgba(22,184,196,0.22), transparent 60%), radial-gradient(50% 90% at 50% 120%, rgba(16,28,50,0.8), transparent 70%)",
        }}
      />
      <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" fill="none" aria-hidden="true">
        <g stroke="rgba(22,184,196,0.3)" strokeWidth="1.1" strokeLinecap="round">
          {[...left, ...right].map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {[...left, ...right].map((d, i) => (
          <circle key={`p-${d}`} r="2.4" fill="#3fd3dd" className="packet">
            <animateMotion dur={`${4.5 + (i % 3)}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
      </svg>

      <div className="container-site py-20 text-center md:py-28">
        <h2 id="cta-title" data-reveal className="mx-auto max-w-3xl text-heading-lg text-white">
          <span className="font-bold">{title[0]}</span> <span className="font-normal text-white/80">{title[1]}</span>
        </h2>
        <p data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="mx-auto mt-5 max-w-xl text-lead text-white/75">
          {text}
        </p>
        <div data-reveal style={{ "--d": "220ms" } as React.CSSProperties} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contacto" className="btn-accent">
            Solicitar diagnóstico
          </Link>
          <Link href="/soluciones" className="btn-ghost-light">
            Ver soluciones
          </Link>
        </div>
      </div>
    </section>
  );
}
