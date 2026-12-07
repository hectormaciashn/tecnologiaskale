type Props = {
  tone?: "dark" | "light";
  className?: string;
};

/** Escudo con candado y trazos de circuito, simplificado del logotipo original para uso en pantalla. */
export function LogoMark({ tone = "dark", className }: Props) {
  const shield = tone === "dark" ? "#1B365D" : "#FFFFFF";
  const inner = tone === "dark" ? "#F3F6FA" : "#1B365D";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M2 20h6M32 20h6M4 14h4l3 3M36 14h-4l-3 3" stroke="#16B8C4" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="2.5" cy="20" r="1.6" fill="#16B8C4" />
      <circle cx="37.5" cy="20" r="1.6" fill="#16B8C4" />
      <path d="M20 4 9.5 8.2v8.3c0 7 4.6 12.6 10.5 14.5 5.9-1.9 10.5-7.5 10.5-14.5V8.2L20 4Z" fill={shield} />
      <path d="M20 7.6 12.6 10.6v6c0 5.1 3.1 9.2 7.4 10.8 4.3-1.6 7.4-5.7 7.4-10.8v-6L20 7.6Z" fill={inner} />
      <rect x="15.6" y="15.6" width="8.8" height="7.4" rx="1.2" fill={shield} />
      <path d="M17.3 15.6v-1.9a2.7 2.7 0 0 1 5.4 0v1.9" stroke={shield} strokeWidth="1.6" fill="none" />
      <circle cx="20" cy="18.8" r="1.2" fill={inner} />
      <path d="M20 19.6v1.8" stroke={inner} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark tone={tone} className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.0625rem] font-extrabold tracking-[0.02em] uppercase ${
            tone === "dark" ? "text-milan" : "text-white"
          }`}
        >
          Skale Mundi
        </span>
        <span
          className={`mt-1 font-display text-[0.5625rem] font-semibold tracking-[0.28em] uppercase ${
            tone === "dark" ? "text-ink-muted" : "text-on-navy-muted"
          }`}
        >
          Cybersecurity
        </span>
      </span>
    </span>
  );
}
