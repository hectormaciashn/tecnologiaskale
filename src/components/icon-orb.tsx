import type { ComponentType, SVGProps } from "react";

type Props = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: { box: "h-11 w-11", icon: "h-5 w-5" },
  md: { box: "h-16 w-16", icon: "h-7 w-7" },
  lg: { box: "h-20 w-20 md:h-24 md:w-24", icon: "h-9 w-9 md:h-10 md:w-10" },
};

/** Sculpted icon token: the system's "3D object" moment, built with gradients instead of renders. */
export function IconOrb({ icon: Icon, size = "md", className = "" }: Props) {
  const s = sizes[size];
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${s.box} ${className}`}
      style={{
        background: "radial-gradient(circle at 32% 28%, #3a6aa8 0%, #1b365d 42%, #0d1729 100%)",
        boxShadow:
          "inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -6px 12px rgba(0,0,0,0.35), 0 10px 24px -10px rgba(16,28,50,0.55), 0 0 0 1px rgba(22,184,196,0.25)",
      }}
      aria-hidden="true"
    >
      <span
        className="absolute top-[12%] left-[22%] h-[28%] w-[40%] rounded-full bg-white/25 blur-[3px]"
        aria-hidden="true"
      />
      <Icon className={`relative ${s.icon} text-white`} />
    </span>
  );
}
