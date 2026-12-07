import type { Metadata } from "next";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { IconOrb } from "@/components/icon-orb";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { ContactForm, ContactFormWithParams } from "./contact-form";

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description:
    "Hable con un especialista de Skale Mundi sobre ciberseguridad, infraestructura TI, backup o redes empresariales. Respondemos con una propuesta de diagnóstico.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/contacto", label: "Contacto" }]}
        title={["Hablemos", "de su operación."]}
        intro="Cuéntenos qué necesita proteger o mejorar. Un especialista revisará su mensaje y le responderá con los siguientes pasos."
      />

      <section className="bg-tint pb-16 md:pb-24">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="relative -mt-10 lg:col-span-7 lg:col-start-6 lg:-mt-40">
            <div data-reveal className="rounded-md border border-tint-line bg-white p-6 shadow-panel sm:p-8">
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithParams />
              </Suspense>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-16">
            <h2 data-reveal className="text-heading-sm font-semibold">
              Otras formas de contacto
            </h2>
            <ul className="mt-6 space-y-3">
              <li data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
                <a
                  href={`mailto:${site.email}`}
                  className="spotlight group flex items-center gap-4 overflow-hidden rounded-md border border-tint-line bg-white p-4 transition-shadow hover:shadow-panel"
                >
                  <IconOrb icon={MailIcon} size="sm" />
                  <span>
                    <span className="block text-sm text-ink-muted">Correo</span>
                    <span className="block font-medium text-ink group-hover:text-milan">{site.email}</span>
                  </span>
                </a>
              </li>
              {site.phone ? (
                <li data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
                  <a
                    href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                    className="spotlight group flex items-center gap-4 overflow-hidden rounded-md border border-tint-line bg-white p-4 transition-shadow hover:shadow-panel"
                  >
                    <IconOrb icon={PhoneIcon} size="sm" />
                    <span>
                      <span className="block text-sm text-ink-muted">Teléfono</span>
                      <span className="block font-medium text-ink group-hover:text-milan">{site.phone}</span>
                    </span>
                  </a>
                </li>
              ) : null}
              <li data-reveal style={{ "--d": "240ms" } as React.CSSProperties}>
                <div className="flex items-center gap-4 rounded-md border border-tint-line bg-white p-4">
                  <IconOrb icon={PinIcon} size="sm" />
                  <span>
                    <span className="block text-sm text-ink-muted">Ubicación</span>
                    <span className="block font-medium text-ink">{site.address}</span>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
