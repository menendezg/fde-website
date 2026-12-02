import type { FAQItem } from '../data/siteConfig';
import { getSiteData, type Locale } from '../i18n/utils';

export function buildOrganizationAndServiceSchema(lang: Locale = 'en') {
  const data = getSiteData(lang);
  const homeUrl = lang === 'es' ? `${data.siteUrl}/es` : data.siteUrl;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${data.siteUrl}/#organization`,
        name: data.legalOrTeamName,
        alternateName: data.brandName,
        url: homeUrl,
        inLanguage: lang,
        description: data.seo.defaultDescription,
        email: data.contact.email,
        areaServed: 'Worldwide',
        availableLanguage: ['en', 'es'],
        knowsAbout: [
          'Forward Deployed Engineering',
          'Deploy Engineering',
          'Artificial Intelligence Engineering',
          'LLM Agents and RAG Pipelines',
          'Business Process and Workflow Automation',
          'Full-Stack Custom Application Development',
          'API and Legacy Enterprise System Integration',
        ],
        founder: data.engineers.map((eng, idx) => ({
          '@type': 'Person',
          '@id': `${data.siteUrl}/#engineer-${idx + 1}`,
          name: eng.name,
          jobTitle: eng.role,
          description: eng.bio,
          knowsAbout: [...eng.specialties, ...eng.stack],
          sameAs: [eng.githubUrl, eng.linkedinUrl].filter(Boolean),
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name:
            lang === 'es'
              ? 'Servicios de Forward Deployed Engineering'
              : 'Forward Deployed Engineering Services',
          itemListElement: data.services.map((svc) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: svc.title,
              description: svc.shortDescription,
              url: `${data.siteUrl}${svc.href}`,
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${data.siteUrl}/#website`,
        url: data.siteUrl,
        name: data.legalOrTeamName,
        inLanguage: ['en', 'es'],
        publisher: {
          '@id': `${data.siteUrl}/#organization`,
        },
      },
    ],
  };
}

export function buildFAQSchema(faqs: FAQItem[], lang: Locale = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildServicePageSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  lang?: Locale;
}) {
  const lang = params.lang ?? 'en';
  const data = getSiteData(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    inLanguage: lang,
    url: `${data.siteUrl}${params.path}`,
    areaServed: 'Worldwide',
    availableLanguage: ['en', 'es'],
    provider: {
      '@type': 'ProfessionalService',
      name: data.legalOrTeamName,
      url: data.siteUrl,
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const data = getSiteData('en');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${data.siteUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}
