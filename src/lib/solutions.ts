export type SolutionSlug = "ciberseguridad" | "infraestructura-ti" | "backup-recovery" | "redes-empresariales";

export type Solution = {
  slug: SolutionSlug;
  name: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: [string, string];
  intro: string;
  capabilities: { title: string; text: string }[];
  scenarios: string[];
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "ciberseguridad",
    name: "Ciberseguridad",
    summary: "Protección de redes, endpoints y datos.",
    metaTitle: "Ciberseguridad empresarial en Honduras",
    metaDescription:
      "Protección de endpoints, firewall, control de accesos y protección de datos para empresas en Honduras. Diagnóstico, implementación y administración continua.",
    keywords: [
      "ciberseguridad Honduras",
      "seguridad informática empresas",
      "protección de endpoints",
      "EDR",
      "firewall empresarial",
      "protección de datos",
    ],
    headline: ["Ciberseguridad", "por capas, desde cada equipo hasta el perímetro."],
    intro:
      "Reducimos la superficie de ataque de su organización con controles que se complementan: el equipo de cada colaborador, las cuentas con las que trabaja, la red que lo conecta y la información que maneja.",
    capabilities: [
      {
        title: "Protección de endpoints",
        text: "Detección y respuesta en estaciones de trabajo y servidores, con políticas centralizadas y aislamiento inmediato de equipos comprometidos.",
      },
      {
        title: "Seguridad perimetral",
        text: "Firewalls de nueva generación, filtrado web y prevención de intrusiones configurados según el tráfico real de su negocio.",
      },
      {
        title: "Protección de datos",
        text: "Clasificación de información, cifrado y control de fugas para lo que no debe salir de la organización.",
      },
      {
        title: "Identidades y accesos",
        text: "Autenticación multifactor, privilegios mínimos y revisión periódica de cuentas activas y permisos.",
      },
      {
        title: "Evaluación de vulnerabilidades",
        text: "Análisis periódicos con hallazgos priorizados por riesgo y un plan de remediación concreto, no un listado interminable.",
      },
      {
        title: "Concientización del personal",
        text: "Capacitación y simulaciones de phishing para que su equipo reconozca los ataques más frecuentes.",
      },
    ],
    scenarios: [
      "Ha sufrido un incidente o un intento de fraude por correo.",
      "Su equipo trabaja de forma remota o híbrida.",
      "Debe responder a auditorías, clientes o reguladores.",
      "No tiene claro qué tan expuesta está su red hoy.",
    ],
    faqs: [
      {
        q: "¿Por dónde conviene empezar?",
        a: "Por un diagnóstico. Revisamos red, equipos, cuentas y respaldos, y entregamos un informe con los riesgos priorizados y un plan por etapas acorde a su presupuesto.",
      },
      {
        q: "¿Pueden trabajar con las herramientas que ya tenemos?",
        a: "Sí. Evaluamos lo que ya tiene instalado y lo aprovechamos cuando cumple su función. Recomendamos reemplazos solo cuando existe una razón técnica o de costo.",
      },
      {
        q: "¿Ofrecen administración continua?",
        a: "Sí. Podemos administrar y supervisar los controles implementados bajo un acuerdo de servicio con tiempos de respuesta definidos.",
      },
    ],
  },
  {
    slug: "infraestructura-ti",
    name: "Infraestructura TI",
    summary: "Servidores, virtualización y Data Center.",
    metaTitle: "Infraestructura TI, servidores y virtualización",
    metaDescription:
      "Servidores, almacenamiento, virtualización y Data Center para empresas en Honduras. Diseño, migración, monitoreo y mantenimiento de su infraestructura.",
    keywords: [
      "infraestructura TI Honduras",
      "servidores empresariales",
      "virtualización",
      "data center",
      "migración de servidores",
      "nube híbrida",
    ],
    headline: ["Infraestructura TI", "dimensionada para su carga de hoy y la de mañana."],
    intro:
      "Diseñamos y mantenemos la base tecnológica sobre la que corre su operación: servidores, almacenamiento y plataformas de virtualización, documentados y listos para crecer.",
    capabilities: [
      {
        title: "Servidores y almacenamiento",
        text: "Dimensionamiento, instalación y configuración de servidores físicos y sistemas de almacenamiento según sus aplicaciones.",
      },
      {
        title: "Virtualización",
        text: "Consolidamos cargas en plataformas virtualizadas con alta disponibilidad, menos hardware y una administración más simple.",
      },
      {
        title: "Data Center",
        text: "Diseño y ordenamiento de cuartos de servidores: energía, climatización, racks y cableado estructurado.",
      },
      {
        title: "Nube híbrida",
        text: "Integramos servicios en la nube con su infraestructura local donde tiene sentido técnico y económico.",
      },
      {
        title: "Monitoreo y mantenimiento",
        text: "Supervisión de disponibilidad y capacidad, con mantenimientos preventivos programados.",
      },
      {
        title: "Migraciones",
        text: "Traslado de servidores y aplicaciones con pruebas previas, ventanas acordadas y plan de reversión.",
      },
    ],
    scenarios: [
      "Sus servidores están llegando al final de su vida útil.",
      "Tiene caídas o lentitud recurrentes.",
      "Va a abrir una nueva sede o a crecer su operación.",
      "Su cuarto de servidores no tiene orden ni documentación.",
    ],
    faqs: [
      {
        q: "¿Nos conviene la nube o una infraestructura local?",
        a: "Depende de sus aplicaciones, su conectividad, sus costos y sus requisitos de información. Con frecuencia la mejor respuesta es una combinación; la definimos con números, no por tendencia.",
      },
      {
        q: "¿Pueden migrar sin detener la operación?",
        a: "Planificamos cada migración en ventanas de bajo impacto, con pruebas previas y un plan de reversión. El objetivo es que su equipo siga trabajando con normalidad.",
      },
      {
        q: "¿Entregan documentación?",
        a: "Sí. Cada proyecto incluye diagramas, inventario, configuraciones y procedimientos de operación.",
      },
    ],
  },
  {
    slug: "backup-recovery",
    name: "Backup & Recovery",
    summary: "Respaldo y continuidad del negocio.",
    metaTitle: "Backup y recuperación ante desastres",
    metaDescription:
      "Respaldo de servidores, Microsoft 365 y Google Workspace, copias inmutables y planes de recuperación ante desastres probados para empresas en Honduras.",
    keywords: [
      "backup empresarial Honduras",
      "respaldo de datos",
      "recuperación ante desastres",
      "continuidad del negocio",
      "protección ransomware",
      "respaldo Microsoft 365",
    ],
    headline: ["Backup & Recovery", "respaldos que se pueden restaurar cuando importa."],
    intro:
      "Un respaldo solo vale si se puede restaurar. Implementamos copias verificadas y planes de recuperación probados para que un fallo de hardware, un error humano o un ransomware no detengan su operación.",
    capabilities: [
      {
        title: "Respaldo de servidores y equipos",
        text: "Copias automáticas de servidores físicos, máquinas virtuales y equipos críticos, con retención definida por tipo de información.",
      },
      {
        title: "Copias inmutables y fuera del sitio",
        text: "Aplicamos la regla 3-2-1 con copias que no pueden alterarse ni cifrarse, aunque un atacante llegue a su red.",
      },
      {
        title: "Microsoft 365 y Google Workspace",
        text: "Respaldo independiente de correo, archivos y sitios colaborativos frente a borrados, cuentas comprometidas o ransomware.",
      },
      {
        title: "Plan de recuperación ante desastres",
        text: "Definimos cuánto dato puede perder cada sistema y en cuánto tiempo debe volver, y documentamos cada paso.",
      },
      {
        title: "Pruebas de restauración",
        text: "Restauraciones programadas con informe de resultados, para saber que el plan funciona antes de necesitarlo.",
      },
      {
        title: "Replicación y alta disponibilidad",
        text: "Réplicas de los sistemas que no pueden detenerse, listas para entrar en operación en minutos.",
      },
    ],
    scenarios: [
      "Nunca ha probado restaurar sus respaldos.",
      "Sus copias están en un disco dentro de la misma oficina.",
      "Le preocupa el impacto de un ransomware.",
      "Su información crítica vive en el correo o en la nube.",
    ],
    faqs: [
      {
        q: "¿Qué es la regla 3-2-1?",
        a: "Mantener tres copias de la información, en dos medios distintos, con una de ellas fuera del sitio. Es la base de cualquier estrategia de respaldo confiable.",
      },
      {
        q: "¿Microsoft 365 ya respalda mis datos?",
        a: "Microsoft garantiza la disponibilidad del servicio, pero la retención de elementos eliminados es limitada. Un respaldo independiente protege frente a borrados, cuentas comprometidas o cifrado malicioso.",
      },
      {
        q: "¿Cada cuánto se deben probar los respaldos?",
        a: "Se define en el plan según la criticidad de cada sistema. Para sistemas críticos recomendamos pruebas de restauración al menos trimestrales.",
      },
    ],
  },
  {
    slug: "redes-empresariales",
    name: "Redes empresariales",
    summary: "Conectividad, firewall y VPN.",
    metaTitle: "Redes empresariales, firewall y VPN",
    metaDescription:
      "Diseño de redes LAN y Wi-Fi, firewall, segmentación, VPN e interconexión de sedes para empresas en Honduras. Conectividad estable y segura.",
    keywords: [
      "redes empresariales Honduras",
      "firewall",
      "VPN empresarial",
      "Wi-Fi empresarial",
      "SD-WAN",
      "cableado estructurado",
    ],
    headline: ["Redes empresariales", "estables, segmentadas y seguras."],
    intro:
      "Diseñamos redes cableadas e inalámbricas que conectan sus sedes, a sus colaboradores remotos y a sus aplicaciones, con el tráfico separado y bajo control.",
    capabilities: [
      {
        title: "LAN y Wi-Fi",
        text: "Estudio de cobertura, diseño y despliegue de redes cableadas e inalámbricas con roaming estable entre áreas.",
      },
      {
        title: "Firewall y segmentación",
        text: "Separamos invitados, operación, cámaras y servidores para que un incidente en una zona no alcance a las demás.",
      },
      {
        title: "VPN y acceso remoto",
        text: "Acceso seguro para colaboradores fuera de la oficina, con autenticación multifactor y permisos por perfil.",
      },
      {
        title: "Interconexión de sedes",
        text: "Enlaces redundantes y SD-WAN para que sus oficinas trabajen como una sola red, incluso si un proveedor falla.",
      },
      {
        title: "Cableado estructurado",
        text: "Instalación certificada, etiquetada y documentada, para que cada punto de red tenga un origen claro.",
      },
      {
        title: "Monitoreo de red",
        text: "Supervisión de enlaces, equipos y consumo para detectar problemas antes de que los note el usuario.",
      },
    ],
    scenarios: [
      "Su Wi-Fi es inestable o no cubre todas las áreas.",
      "Tiene varias sedes que necesitan compartir sistemas.",
      "Su equipo necesita trabajar de forma remota con seguridad.",
      "Toda su red está en un solo segmento sin separación.",
    ],
    faqs: [
      {
        q: "¿Qué significa segmentar la red?",
        a: "Dividirla en zonas separadas según su función. Así, un equipo comprometido en la red de invitados no puede llegar a los servidores o a la contabilidad.",
      },
      {
        q: "¿Qué es SD-WAN y cuándo conviene?",
        a: "Es una forma de administrar varios enlaces de internet como uno solo, eligiendo el mejor camino para cada aplicación. Conviene cuando tiene varias sedes o depende de aplicaciones en la nube.",
      },
      {
        q: "¿Coordinan con nuestro proveedor de internet?",
        a: "Sí. Coordinamos directamente con sus proveedores de enlace para la instalación, la configuración y la atención de fallas.",
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
