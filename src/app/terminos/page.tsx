import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Términos de uso",
  description: `Condiciones que regulan el acceso y uso del sitio web ${site.domain} de ${site.name}.`,
  path: "/terminos",
});

const sections: LegalSection[] = [
  {
    id: "objeto",
    title: "Objeto y aceptación",
    body: (
      <p>
        Estos términos regulan el acceso y uso del sitio web {site.domain} (el &laquo;Sitio&raquo;), titularidad de{" "}
        <strong>{site.legalName}</strong> (&laquo;{site.name}&raquo;). Al navegar por el Sitio usted acepta estos
        términos. Si no está de acuerdo con ellos, le pedimos no utilizarlo.
      </p>
    ),
  },
  {
    id: "uso",
    title: "Uso permitido",
    body: (
      <>
        <p>Usted se compromete a usar el Sitio de forma lícita y de buena fe. En particular, no debe:</p>
        <ul>
          <li>Intentar acceder sin autorización a sistemas, cuentas o información del Sitio o de terceros.</li>
          <li>Introducir código malicioso, realizar pruebas de intrusión o ataques de denegación de servicio.</li>
          <li>Usar el formulario de contacto para enviar publicidad no solicitada o contenido ilícito.</li>
          <li>Extraer contenido de forma automatizada que afecte el funcionamiento normal del Sitio.</li>
        </ul>
        <p>
          Si desea reportar una vulnerabilidad de seguridad en el Sitio, escríbanos a{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Agradecemos los reportes responsables.
        </p>
      </>
    ),
  },
  {
    id: "contenido",
    title: "Carácter informativo del contenido",
    body: (
      <p>
        La información publicada en el Sitio describe de forma general nuestros servicios y tiene fines informativos.
        No constituye una oferta vinculante ni asesoría técnica para un caso concreto. Los alcances, precios y niveles de
        servicio se establecen únicamente en las propuestas y contratos que se firmen con cada cliente.
      </p>
    ),
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    body: (
      <p>
        Los textos, diseños, logotipos, marcas, gráficos y código del Sitio pertenecen a {site.name} o a sus licenciantes
        y están protegidos por la legislación de propiedad intelectual. No se permite su reproducción, distribución o
        modificación sin autorización previa y por escrito, salvo el uso personal y no comercial necesario para navegar
        por el Sitio.
      </p>
    ),
  },
  {
    id: "enlaces",
    title: "Enlaces a sitios de terceros",
    body: (
      <p>
        El Sitio puede incluir enlaces a sitios de terceros. {site.name} no controla ni se hace responsable de su
        contenido, sus políticas o su disponibilidad. El acceso a esos sitios es bajo su propia responsabilidad.
      </p>
    ),
  },
  {
    id: "responsabilidad",
    title: "Disponibilidad y responsabilidad",
    body: (
      <p>
        Procuramos que el Sitio esté disponible y libre de errores, pero no podemos garantizarlo de forma
        ininterrumpida. En la medida permitida por la ley, {site.name} no será responsable de los daños derivados del
        uso del Sitio, de interrupciones del servicio o de decisiones tomadas únicamente con base en su contenido
        informativo.
      </p>
    ),
  },
  {
    id: "datos",
    title: "Datos personales y cookies",
    body: (
      <p>
        El tratamiento de los datos que nos facilite se rige por nuestra{" "}
        <Link href="/privacidad">política de privacidad</Link>, y el uso de cookies y almacenamiento local por nuestra{" "}
        <Link href="/cookies">política de cookies</Link>.
      </p>
    ),
  },
  {
    id: "modificaciones",
    title: "Modificaciones",
    body: (
      <p>
        Podemos modificar estos términos en cualquier momento. La versión vigente será siempre la publicada en esta
        página, con su fecha de última actualización.
      </p>
    ),
  },
  {
    id: "ley",
    title: "Ley aplicable y jurisdicción",
    body: (
      <p>
        Estos términos se rigen por las leyes de la República de Honduras. Cualquier controversia relacionada con el
        Sitio se someterá a los tribunales competentes de Honduras, sin perjuicio de los derechos que la legislación de
        protección al consumidor reconozca a los usuarios.
      </p>
    ),
  },
  {
    id: "contacto",
    title: "Contacto",
    body: (
      <p>
        Para cualquier consulta sobre estos términos, escríbanos a <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
];

export default function TerminosPage() {
  return (
    <LegalPage
      href="/terminos"
      title="Términos de uso"
      intro={<p>Le pedimos leer con atención estas condiciones antes de usar el Sitio.</p>}
      sections={sections}
    />
  );
}
