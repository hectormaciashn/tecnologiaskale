/**
 * Datos globales del sitio.
 * PENDIENTE (cliente): confirmar razón social, correo, teléfono y dirección.
 */
export const site = {
  name: "Skale Mundi",
  legalName: "Skale Mundi", // PENDIENTE: razón social registrada
  tagline: "Ciberseguridad e infraestructura TI",
  url: "https://tecnologiaskale.com",
  domain: "tecnologiaskale.com",
  locale: "es_HN",
  lang: "es-HN",
  country: "Honduras",
  email: "contacto@tecnologiaskale.com", // PENDIENTE: confirmar buzón
  privacyEmail: "privacidad@tecnologiaskale.com", // PENDIENTE: confirmar buzón
  phone: "" as string, // PENDIENTE: formato +504 0000-0000
  address: "Honduras", // PENDIENTE: dirección física
  description:
    "Ciberseguridad, infraestructura TI, backup y redes empresariales en Honduras. Diseñamos, implementamos y administramos la tecnología que sostiene su operación.",
  legalUpdated: "7 de diciembre de 2026",
} as const;

/** True on the develop/staging deployment (set NEXT_PUBLIC_SITE_ENV=staging at build time). */
export const isStaging = process.env.NEXT_PUBLIC_SITE_ENV === "staging";

export const mainNav = [
  { href: "/soluciones", label: "Soluciones" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const legalNav = [
  { href: "/terminos", label: "Términos de uso" },
  { href: "/privacidad", label: "Política de privacidad" },
  { href: "/cookies", label: "Política de cookies" },
] as const;
