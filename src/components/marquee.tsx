const items = [
  "Protección de endpoints",
  "Firewall de nueva generación",
  "Segmentación de red",
  "Autenticación multifactor",
  "Copias inmutables",
  "Recuperación ante desastres",
  "Virtualización",
  "SD-WAN",
  "VPN empresarial",
  "Monitoreo continuo",
  "Cableado estructurado",
  "Respaldo de Microsoft 365",
];

export function CapabilityMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-4 px-4 text-[0.9375rem] whitespace-nowrap text-on-navy-muted">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-cyan/80" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-t border-white/10 py-5">
      <div className="marquee-track motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none">
        {row(false)}
        <span className="contents motion-reduce:hidden">{row(true)}</span>
      </div>
    </div>
  );
}
