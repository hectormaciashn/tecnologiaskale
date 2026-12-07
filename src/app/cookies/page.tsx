import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Política de cookies",
  description: `Qué cookies y almacenamiento local usa ${site.domain}, para qué sirven y cómo puede gestionar sus preferencias.`,
  path: "/cookies",
});

const sections: LegalSection[] = [
  {
    id: "que-son",
    title: "Qué son las cookies",
    body: (
      <p>
        Las cookies son pequeños archivos que un sitio web guarda en su navegador. Tecnologías similares, como el
        almacenamiento local (localStorage), cumplen funciones parecidas. En esta política usamos el término
        &laquo;cookies&raquo; para referirnos a ambas.
      </p>
    ),
  },
  {
    id: "que-usamos",
    title: "Qué cookies usamos",
    body: (
      <>
        <h3>Necesarias</h3>
        <p>Permiten que el Sitio funcione y recuerdan sus decisiones. No requieren consentimiento y no se usan para identificarle.</p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Tipo</th>
                <th scope="col">Finalidad</th>
                <th scope="col">Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>sm-cookie-consent-v1</td>
                <td>Almacenamiento local</td>
                <td>Guarda su elección sobre las cookies de medición.</td>
                <td>Hasta que usted la borre</td>
              </tr>
              <tr>
                <td>Cloudflare Turnstile</td>
                <td>Verificación de seguridad (tercero: Cloudflare)</td>
                <td>Se carga solo en la página de contacto para confirmar que el formulario lo envía una persona.</td>
                <td>Durante la verificación</td>
              </tr>
              <tr>
                <td>Cookies técnicas de Cloudflare</td>
                <td>Seguridad (tercero: Cloudflare)</td>
                <td>Puede establecerlas la red de Cloudflare para proteger el sitio frente a bots y ataques.</td>
                <td>Según la protección aplicada</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>De medición (analíticas)</h3>
        <p>
          Nos ayudarían a entender de forma agregada cómo se usa el Sitio para mejorarlo. <strong>Actualmente no
          utilizamos cookies de medición.</strong> Si las incorporamos, solo se activarán si usted las acepta y
          actualizaremos esta tabla con el proveedor, la finalidad y la duración de cada una.
        </p>

        <h3>Publicitarias</h3>
        <p>No utilizamos cookies publicitarias ni de seguimiento entre sitios.</p>
      </>
    ),
  },
  {
    id: "gestionar",
    title: "Cómo gestionar sus preferencias",
    body: (
      <>
        <p>
          Puede cambiar su elección en cualquier momento desde el siguiente botón, también disponible en el pie de cada
          página:
        </p>
        <p>
          <CookieSettingsButton className="btn-outline" />
        </p>
        <p>
          También puede borrar o bloquear las cookies desde la configuración de su navegador. Tenga en cuenta que
          bloquear las cookies necesarias puede hacer que el Sitio le vuelva a pedir su preferencia en cada visita.
        </p>
      </>
    ),
  },
  {
    id: "mas-informacion",
    title: "Más información",
    body: (
      <p>
        Para saber cómo tratamos sus datos personales consulte nuestra <Link href="/privacidad">política de privacidad</Link>.
        Si tiene preguntas, escríbanos a <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      href="/cookies"
      title="Política de cookies"
      intro={<p>Esta política explica qué cookies usa {site.domain}, para qué sirven y cómo puede controlarlas.</p>}
      sections={sections}
    />
  );
}
