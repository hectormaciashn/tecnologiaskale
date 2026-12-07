import type { ComponentType, SVGProps } from "react";
import { LogoMark } from "./logo";
import {
  CloudIcon,
  FingerprintIcon,
  KeyIcon,
  NetworkIcon,
  PulseIcon,
  RestoreIcon,
  ServerIcon,
  ShieldIcon,
} from "./icons";

type Token = { icon: ComponentType<SVGProps<SVGSVGElement>>; label: string };

const tokens: Token[] = [
  { icon: ShieldIcon, label: "Protección de endpoints" },
  { icon: NetworkIcon, label: "Redes y firewall" },
  { icon: ServerIcon, label: "Servidores" },
  { icon: CloudIcon, label: "Nube híbrida" },
  { icon: RestoreIcon, label: "Backup y recuperación" },
  { icon: KeyIcon, label: "Control de accesos" },
  { icon: FingerprintIcon, label: "Identidades" },
  { icon: PulseIcon, label: "Monitoreo" },
];

const C = 300;
const R = 212;

export function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="sm-sphere" cx="36%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#3f72b3" />
            <stop offset="38%" stopColor="#1b365d" />
            <stop offset="78%" stopColor="#0c1628" />
            <stop offset="100%" stopColor="#081020" />
          </radialGradient>
          <radialGradient id="sm-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#16b8c4" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#1b365d" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#101c32" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sm-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16b8c4" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#16b8c4" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#16b8c4" stopOpacity="0.5" />
          </linearGradient>
          <filter id="sm-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Halo and guide rings */}
        <circle cx={C} cy={C} r="290" fill="url(#sm-halo)" />
        <circle cx={C} cy={C} r="282" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 8" />
        <circle cx={C} cy={C} r="152" fill="none" stroke="rgba(255,255,255,0.07)" />

        {/* Rotating orbit with tokens, spokes and packets */}
        <g className="orbit-spin">
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.12)" />
          {tokens.map((t, i) => {
            const a = (i / tokens.length) * Math.PI * 2 - Math.PI / 2;
            const x = C + R * Math.cos(a);
            const y = C + R * Math.sin(a);
            const ix = C + 104 * Math.cos(a);
            const iy = C + 104 * Math.sin(a);
            const spoke = `M${x.toFixed(1)} ${y.toFixed(1)}L${ix.toFixed(1)} ${iy.toFixed(1)}`;
            return (
              <g key={t.label}>
                {i % 2 === 0 ? (
                  <>
                    <path d={spoke} stroke="rgba(22,184,196,0.22)" strokeDasharray="3 5" />
                    <circle r="3" fill="#3fd3dd" className="packet">
                      <animateMotion
                        dur="3.2s"
                        begin={`${1.6 + i * 0.55}s`}
                        repeatCount="indefinite"
                        path={spoke}
                        keyPoints="0;1"
                        keyTimes="0;1"
                        calcMode="spline"
                        keySplines="0.4 0 0.6 1"
                      />
                      <animate attributeName="opacity" values="0;1;1;0" dur="3.2s" begin={`${1.6 + i * 0.55}s`} repeatCount="indefinite" />
                    </circle>
                  </>
                ) : null}
                <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                  <g className="orbit-counter">
                    <title>{t.label}</title>
                    <circle r="27" fill="#16253f" stroke="rgba(255,255,255,0.16)" />
                    <circle r="27" fill="none" stroke="url(#sm-rim)" strokeOpacity="0.35" />
                    <t.icon x={-11} y={-11} width={22} height={22} className="text-white/85" />
                  </g>
                </g>
              </g>
            );
          })}
        </g>

        {/* Radar pulses */}
        <circle cx={C} cy={C} r="98" fill="none" stroke="#16b8c4" strokeWidth="1.2" className="radar" />
        <circle cx={C} cy={C} r="98" fill="none" stroke="#16b8c4" strokeWidth="1.2" className="radar" style={{ animationDelay: "1.8s" }} />

        {/* Sphere */}
        <ellipse cx={C} cy={C + 112} rx="80" ry="12" fill="#000" opacity="0.35" filter="url(#sm-blur)" />
        <circle cx={C} cy={C} r="98" fill="url(#sm-sphere)" />
        <circle cx={C} cy={C} r="97.5" fill="none" stroke="url(#sm-rim)" strokeWidth="1.5" />
        <ellipse cx={C - 30} cy={C - 42} rx="42" ry="22" fill="#fff" opacity="0.1" filter="url(#sm-blur)" />
      </svg>

      <div className="absolute top-1/2 left-1/2 h-[17%] w-[17%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]">
        <LogoMark tone="light" className="h-full w-full" />
      </div>
    </div>
  );
}
