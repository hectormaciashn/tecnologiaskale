import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad",
  description: `Cómo ${site.name} recopila, usa y protege los datos personales que usted nos facilita a través de ${site.domain}.`,
  path: "/privacidad",
});

const sections: LegalSection[] = [
  {
    id: "responsable",
    title: "Responsable del tratamiento",
    body: (
      <>
        <p>
          El responsable del tratamiento de sus datos personales es <strong>{site.legalName}</strong>, con domicilio en{" "}
          {site.address}. Para cualquier consulta sobre esta política puede escribirnos a{" "}
          <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    title: "Datos que recopilamos",
    body: (
      <>
        <p>Recopilamos únicamente los datos necesarios para atender su solicitud y operar el sitio de forma segura:</p>
        <ul>
          <li>
            <strong>Datos que usted nos facilita</strong> en el formulario de contacto: nombre, empresa, correo
            electrónico, teléfono, la solución de su interés y el contenido de su mensaje.
          </li>
          <li>
            <strong>Datos técnicos</strong> generados al visitar el sitio: dirección IP, tipo de navegador y fecha y hora
            de acceso. Se usan para seguridad, prevención de abuso y funcionamiento del servicio de alojamiento. Al
            enviar el formulario, la verificación de seguridad analiza señales técnicas del navegador para distinguir
            personas de programas automatizados.
          </li>
          <li>
            <strong>Preferencias de cookies</strong> que usted elige, guardadas en su propio navegador. Vea la{" "}
            <Link href="/cookies">política de cookies</Link>.
          </li>
        </ul>
        <p>No solicitamos datos sensibles ni recopilamos información a través de formularios ocultos.</p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Para qué usamos sus datos",
    body: (
      <ul>
        <li>Responder a su consulta y, si lo solicita, preparar una propuesta de servicios.</li>
        <li>Mantener la comunicación comercial que usted haya iniciado con nosotros.</li>
        <li>Proteger el sitio frente a usos fraudulentos, envíos automatizados y ataques.</li>
        <li>Cumplir obligaciones legales que nos sean aplicables.</li>
      </ul>
    ),
  },
  {
    id: "base",
    title: "Fundamento del tratamiento",
    body: (
      <>
        <p>
          Tratamos sus datos con base en su <strong>consentimiento</strong>, que usted otorga al enviar el formulario de
          contacto, y en nuestro <strong>interés legítimo</strong> en mantener la seguridad del sitio. Puede retirar su
          consentimiento en cualquier momento sin que ello afecte la licitud del tratamiento previo.
        </p>
        <p>
          Esta política se rige por la Constitución de la República de Honduras, en particular la garantía de hábeas
          data reconocida en su artículo 182, y por la demás legislación hondureña aplicable.
        </p>
      </>
    ),
  },
  {
    id: "conservacion",
    title: "Tiempo de conservación",
    body: (
      <p>
        Conservamos los datos de contacto mientras sea necesario para atender su solicitud y hasta veinticuatro (24)
        meses después de la última comunicación, salvo que exista una relación contractual o una obligación legal que
        requiera un plazo mayor. Los registros técnicos de seguridad se conservan por períodos breves, normalmente no
        mayores a noventa (90) días.
      </p>
    ),
  },
  {
    id: "destinatarios",
    title: "Con quién compartimos sus datos",
    body: (
      <>
        <p>
          No vendemos ni alquilamos sus datos personales. Solo los compartimos con proveedores que nos ayudan a operar el
          sitio y que actúan bajo nuestras instrucciones:
        </p>
        <ul>
          <li>
            Cloudflare, Inc., que aloja el sitio, lo protege frente a ataques y verifica que los envíos del formulario
            los realiza una persona (Cloudflare Turnstile). Procesa los datos técnicos de cada visita.
          </li>
          <li>Proveedor de envío de correo electrónico (Resend), que entrega los mensajes del formulario a nuestro equipo.</li>
        </ul>
        <p>
          Algunos de estos proveedores pueden almacenar información fuera de Honduras, incluidos los Estados Unidos.
          Seleccionamos proveedores que aplican medidas de seguridad y confidencialidad adecuadas. También podremos
          revelar datos cuando lo exija una autoridad competente conforme a la ley.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Sus derechos",
    body: (
      <>
        <p>Usted puede ejercer en cualquier momento los siguientes derechos sobre sus datos personales:</p>
        <ul>
          <li>
            <strong>Acceso:</strong> conocer qué datos suyos tratamos.
          </li>
          <li>
            <strong>Rectificación:</strong> corregir datos inexactos o incompletos.
          </li>
          <li>
            <strong>Cancelación:</strong> solicitar la eliminación de sus datos.
          </li>
          <li>
            <strong>Oposición:</strong> pedir que dejemos de tratarlos para una finalidad concreta.
          </li>
        </ul>
        <p>
          Para ejercerlos, escriba a <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a> indicando su nombre,
          el derecho que desea ejercer y un medio de contacto. Responderemos en un plazo razonable, que no excederá de
          quince (15) días hábiles. Si considera que sus derechos no fueron atendidos, puede acudir a la garantía de
          hábeas data ante las autoridades competentes de Honduras.
        </p>
      </>
    ),
  },
  {
    id: "seguridad",
    title: "Seguridad de la información",
    body: (
      <p>
        Aplicamos medidas técnicas y organizativas razonables para proteger sus datos frente a accesos no autorizados,
        pérdida o alteración: conexión cifrada (HTTPS), validación de formularios, limitación de envíos, control de
        accesos y acuerdos de confidencialidad con nuestro personal. Ningún sistema es completamente infalible, pero
        trabajamos de forma continua para mantener un nivel de protección adecuado.
      </p>
    ),
  },
  {
    id: "menores",
    title: "Menores de edad",
    body: (
      <p>
        Este sitio está dirigido a empresas y profesionales. No recopilamos de forma intencional datos de menores de
        dieciocho (18) años. Si detectamos que hemos recibido datos de un menor, los eliminaremos.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "Cambios a esta política",
    body: (
      <p>
        Podemos actualizar esta política para reflejar cambios legales o en nuestros servicios. Publicaremos la versión
        vigente en esta página con su fecha de actualización. Si los cambios son relevantes, lo indicaremos de forma
        visible en el sitio.
      </p>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <LegalPage
      href="/privacidad"
      title="Política de privacidad"
      intro={
        <p>
          En {site.name} protegemos la información que usted nos confía. Esta política explica qué datos recopilamos en{" "}
          {site.domain}, para qué los usamos, con quién los compartimos y cómo puede ejercer sus derechos.
        </p>
      }
      sections={sections}
    />
  );
}
