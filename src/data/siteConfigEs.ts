import type {
  EngineerProfile,
  ServiceOffering,
  EngagementModel,
  CaseBlueprint,
  FAQItem,
} from './siteConfig';
import { siteConfig } from './siteConfig';

export const siteConfigEs = {
  brandName: siteConfig.brandName,
  legalOrTeamName: siteConfig.legalOrTeamName,
  siteUrl: siteConfig.siteUrl,
  tagline:
    'Dos Forward Deployed Engineers Senior para IA, Automatizaciones y Apps a Medida',
  availabilityBadge:
    'Disponibles para Roles FDE por Contrato, Sprints Fraccionales y Side Projects',
  location:
    'Remoto Global · Zonas Horarias de América y Europa (UTC-5 a UTC+2)',
  contact: {
    email: siteConfig.contact.email,
    bookingUrl: siteConfig.contact.bookingUrl,
    responseSla: 'Respuesta directa de un ingeniero en menos de 24 horas',
  },

  seo: {
    defaultTitle:
      'Forward Deployed Engineers | IA, Automatizaciones y Apps a Medida',
    titleTemplate: '%s | Fieldline Forward Deployed Engineers',
    defaultDescription:
      'Contrata un equipo de 2 Senior Forward Deployed Engineers (Deploy Engineers). Nos integramos directamente en tu operación para diseñar y desplegar agentes de IA, automatizaciones de procesos y aplicaciones web en días.',
    primaryKeywords: [
      'Forward Deployed Engineer',
      'Forward Deployed Engineers en español',
      'Contratar Deploy Engineers',
      'Ingenieros Forward Deployed',
      'Forward Deployed AI Engineer',
      'Ingenieros de IA y Automatización',
      'Automatización de procesos con IA',
      'Desarrollo de agentes de IA en producción',
      'Aplicaciones web y herramientas internas a medida',
      'Ingenieros freelance IA y automatizaciones',
    ],
  },

  engineers: [
    {
      name: siteConfig.engineers[0].name,
      role: 'Senior Forward Deployed Engineer · Arquitectura de IA y Sistemas',
      tagline:
        'Se integra con los equipos operativos para transformar procesos manuales caóticos y APIs fragmentadas en software confiable en producción.',
      bio: 'Ingeniero full-stack y Forward Deployed Engineer con amplia experiencia entregando sistemas de cero a producción, pipelines de LLMs/agentes, automatizaciones orientadas a eventos y aplicaciones web escalables que resuelven cuellos de botella reales.',
      specialties: [
        'IA Forward Deployed y Agentes LLM',
        'Automatización End-to-End de Flujos',
        'Integración de APIs y Sistemas Legacy',
        'Aplicaciones Web Full-Stack en Producción',
      ],
      stack: siteConfig.engineers[0].stack,
      githubUrl: siteConfig.engineers[0].githubUrl,
      linkedinUrl: siteConfig.engineers[0].linkedinUrl,
      yearsExperience: 'Senior+',
    },
    {
      name: 'Co-Fundador & Socio Ingeniero',
      role: 'Senior Forward Deployed Engineer · Datos, Automatizaciones y Producto',
      tagline:
        'Conecta la lógica del negocio con ingeniería en producción—desplegando pipelines de datos, herramientas internas y apps para clientes.',
      bio: 'Deploy Engineer experimentado enfocado en trabajar codo a codo con stakeholders, mapear cuellos de botella operativos y desplegar automatizaciones, sistemas RAG y software a medida sin intermediarios de agencia.',
      specialties: [
        'Automatización de Operaciones de Negocio',
        'Pipelines de Datos y Arquitectura RAG',
        'MVPs Rápidos y Portales Internos',
        'Infraestructura Cloud y Confiabilidad',
      ],
      stack: siteConfig.engineers[1].stack,
      githubUrl: siteConfig.engineers[1].githubUrl,
      linkedinUrl: siteConfig.engineers[1].linkedinUrl,
      yearsExperience: 'Senior+',
    },
  ] satisfies EngineerProfile[],

  services: [
    {
      slug: 'ai-deploy-engineers',
      href: '/es/services/ai-deploy-engineers',
      badge: '01 · IA Forward Deployed',
      title: 'Ingeniería de IA y Agentes Forward Deployed',
      shortDescription:
        'Sacamos la IA de las presentaciones y desplegamos pipelines LLM reales, búsqueda RAG, procesamiento documental y agentes conectados a los datos de tu empresa.',
      fdeRoleFocus:
        'Actuamos como Forward Deployed AI Engineers integrados: identificamos casos de alto retorno, creamos evaluaciones (evals), conectamos tus datos y llevamos IA segura a la operación diaria.',
      deliverables: [
        'Asistentes RAG en producción conectados a tu documentación y bases SQL',
        'Pipelines automáticos para facturas, documentos, tickets y correos',
        'Agentes de IA integrados con Slack, CRM, ERP y APIs internas',
        'Suites de evaluación LLM, control de latencia e interfaces de revisión humana',
      ],
      keywords: [
        'Forward Deployed AI Engineer',
        'Contratar Ingeniero de IA',
        'Implementación de Agentes de IA y LLMs',
        'Ingeniero RAG en producción',
      ],
    },
    {
      slug: 'automation-engineers',
      href: '/es/services/automation-engineers',
      badge: '02 · Automatización de Flujos',
      title: 'Deploy Engineers para Automatizaciones End-to-End',
      shortDescription:
        'Elimina tareas repetitivas de copiar y pegar, hojas de cálculo frágiles y traspasos manuales mediante automatizaciones robustas en código e híbridas.',
      fdeRoleFocus:
        'Nos integramos como Deploy Engineers junto a tus equipos de operaciones, ventas, finanzas o soporte para mapear cada caso borde y reemplazar horas manuales por sistemas autónomos.',
      deliverables: [
        'Orquestación multi-sistema entre HubSpot/Salesforce, Stripe, Notion, Slack y ERPs',
        'Workers en Python/TypeScript, webhooks, colas de reintento e idempotencia',
        'Arquitecturas híbridas n8n / Make + código propio listas para escalar',
        'Alertas en tiempo real, trazabilidad completa y paneles de recuperación de fallos',
      ],
      keywords: [
        'Deploy Engineer de Automatización',
        'Automatización de procesos de negocio',
        'Ingeniero de integraciones API',
        'Automatización operativa con IA',
      ],
    },
    {
      slug: 'custom-apps',
      href: '/es/services/custom-apps',
      badge: '03 · Apps y Herramientas',
      title: 'Apps a Medida, Portales y Herramientas Internas',
      shortDescription:
        'Cuando el SaaS genérico se queda corto, diseñamos, construimos y desplegamos aplicaciones web full-stack, portales de clientes y MVPs con IA en semanas.',
      fdeRoleFocus:
        'Operamos como tu dupla de producto Forward Deployed: dueños del esquema de base de datos, APIs backend, interfaz limpia, autenticación y despliegue cloud de punta a punta.',
      deliverables: [
        'Dashboards operativos a medida y paneles de control back-office',
        'Portales para clientes, flujos de onboarding y herramientas de autogestión',
        'MVPs SaaS nativos en IA y side projects listos para facturar desde el día uno',
        'Migraciones SQL, autenticación, permisos por rol y entrega limpia con CI/CD',
      ],
      keywords: [
        'Contratar Full-Stack Deploy Engineers',
        'Desarrollo de herramientas internas a medida',
        'Ingenieros para MVP rápido y apps web',
        'Embedded Product Engineers',
      ],
    },
  ] satisfies ServiceOffering[],

  engagementModels: [
    {
      title: 'Side Project / Sprint de Alcance Fijo',
      badge: 'Retorno Rápido',
      timeline: '1 – 4 Semanas',
      description:
        '¿Tienes un cuello de botella concreto, una idea de automatización o una app con IA que necesitas lanzar rápido? Definimos el entregable exacto y desplegamos en producción.',
      idealFor: [
        'Automatizar un flujo manual doloroso en operaciones o finanzas',
        'Lanzar una herramienta interna, copiloto de IA o portal de clientes',
        'Validar y poner en producción un MVP de IA que genere ingresos',
      ],
    },
    {
      title: 'Dupla Forward Deployed Fraccional',
      badge: 'Velocidad Continua',
      timeline: 'Retainer Mensual Part-Time',
      description:
        'Suma dos Deploy Engineers senior a tu Slack y GitHub cada semana: diagnosticando cuellos de botella, integrando sistemas y lanzando mejoras continuas de IA y automatización.',
      idealFor: [
        'Empresas en crecimiento sin equipo interno de IA/automatización',
        'Iteración continua en múltiples áreas operativas',
        'Fundadores que necesitan ejecución técnica senior sin burocracia',
      ],
    },
    {
      title: 'Roles Forward Deployed Engineer por Contrato',
      badge: 'Rol Integrado',
      timeline: 'Contrato de 1 – 6+ Meses',
      description:
        '¿Buscas contratar Forward Deployed Software o AI Engineers para integrarse con tus clientes enterprise o equipos internos? Contrátanos de forma individual o en dupla.',
      idealFor: [
        'Startups de IA y SaaS integrando clientes corporativos complejos',
        'Conectores personalizados, migraciones de datos e ingeniería de campo',
        'Puente técnico directo entre ingeniería de producto y clientes clave',
      ],
    },
  ] satisfies EngagementModel[],

  blueprints: [
    {
      category: 'Triage con IA y Sincronización ERP',
      title: 'Bandeja Operativa Caótica → Órdenes Validadas en ERP en 12 Segundos',
      problem:
        'El equipo operativo perdía +25 horas/semana leyendo órdenes de compra en PDF y correos desordenados, cargando ítems manualmente en el ERP y persiguiendo SKUs faltantes.',
      deployedSolution:
        'Nos integramos 48 horas con el líder de operaciones para capturar casos reales. Desplegamos extracción estructurada con LLMs + reglas determinísticas, cola de revisión rápida para anomalías y sincronización vía webhooks al ERP.',
      stack: ['Python', 'TypeScript', 'Extracción LLM Estructurada', 'PostgreSQL', 'REST Webhooks'],
      impact: '88% automatización directa · Cero órdenes perdidas · En producción en 2.5 semanas',
    },
    {
      category: 'Integración FDE de Cara al Cliente',
      title: 'Motor de Conectores Enterprise y Onboarding Multi-Tenant',
      problem:
        'Una empresa SaaS B2B frenaba ventas enterprise porque cada cliente exigía esquemas CRM distintos, archivos SFTP y reglas de autenticación que el equipo core no daba abasto para construir.',
      deployedSolution:
        'Actuamos como Forward Deployed Engineers por contrato: diseñamos una capa modular de transformación, construimos 6 conectores enterprise y entregamos un panel interno de monitoreo.',
      stack: ['Node.js', 'TypeScript', 'Next.js', 'Queue Workers', 'Docker'],
      impact: '6 clientes enterprise desbloqueados · Onboarding reducido de 6 semanas a 5 días',
    },
    {
      category: 'App Interna de IA y Conocimiento',
      title: 'Copiloto de Soporte de Campo Conectado a SQL en Vivo + Manuales Técnicos',
      problem:
        'Ingenieros de soporte buscaban en más de 400 PDFs, guías en Notion y tablas SQL para responder tickets urgentes de clientes.',
      deployedSolution:
        'Construimos y desplegamos un asistente con búsqueda híbrida con citas verificables + consultas SQL de solo lectura en Slack y web, con suite de evaluación de precisión.',
      stack: ['Hybrid RAG', 'pgvector', 'React', 'FastAPI', 'Slack API'],
      impact: '60% menos tiempo de resolución · 100% de respuestas con fuente citada',
    },
  ] satisfies CaseBlueprint[],

  faqs: [
    {
      question: '¿Qué hace exactamente un Forward Deployed Engineer (Deploy Engineer)?',
      answer:
        'Popularizado por empresas como Palantir, Ramp y OpenAI, un Forward Deployed Engineer (FDE)—también llamado Deploy Engineer—es un ingeniero de software senior que se integra directamente con los usuarios u operadores en lugar de esconderse detrás de capas de gestión. Diagnosticamos flujos reales desordenados, conectamos sistemas fragmentados, escribimos código en producción y nos quedamos hasta generar impacto medible.',
    },
    {
      question: '¿Por qué contratar una dupla de 2 Deploy Engineers en lugar de una agencia o un freelancer?',
      answer:
        'Las agencias cobran altos costos fijos mientras delegan tu proyecto a perfiles junior detrás de gestores de cuenta. Un freelancer solitario puede convertirse en cuello de botella entre backend, frontend, IA e infraestructura. Como dos amigos e ingenieros senior de confianza, hablas directo con nosotros, revisamos cada decisión arquitectónica entre pares, cubrimos todo el stack y entregamos el doble de rápido.',
    },
    {
      question: '¿Aceptan proyectos cortos (side projects) y automatizaciones puntuales, o solo contratos largos?',
      answer:
        'Ambos. Buscamos activamente side projects de alto impacto y sprints de alcance fijo (1 a 4 semanas) donde la IA, las automatizaciones o una app a medida resuelvan un problema concreto, además de retainers fraccionales y contratos como Forward Deployed Engineers.',
    },
    {
      question: '¿Qué tipo de problemas son ideales para resolver con IA y automatizaciones?',
      answer:
        'Cualquier proceso donde personas talentosas actúan como "routers humanos": leer PDFs o correos para cargar datos en otro sistema, conciliar planillas entre CRM y ERP, clasificar tickets o leads, generar reportes repetitivos o conectar herramientas SaaS que no se comunican bien entre sí.',
    },
    {
      question: '¿Quién es dueño del código, la infraestructura y la propiedad intelectual?',
      answer:
        'Tú eres dueño del 100% del repositorio, prompts, flujos, documentación e infraestructura cloud desde el primer día. Desplegamos directamente en tus cuentas de GitHub y nube con documentación clara, sin ataduras.',
    },
    {
      question: '¿Qué tan rápido pueden empezar y entregar una primera versión funcional?',
      answer:
        'Generalmente iniciamos a los pocos días de una breve llamada técnica. Siguiendo la metodología de Forward Deployed Engineering, buscamos poner un flujo end-to-end funcionando en producción con datos reales en los primeros 5 a 10 días.',
    },
  ] satisfies FAQItem[],
};
