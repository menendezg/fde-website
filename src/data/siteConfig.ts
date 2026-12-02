/**
 * CENTRAL SITE CONFIGURATION
 * Edit your brand name, domain, contact links, and the 2 engineer profiles here.
 * Every page, SEO tag, JSON-LD schema, and CTA reads from this file.
 */

export interface EngineerProfile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  specialties: string[];
  stack: string[];
  githubUrl: string;
  linkedinUrl: string;
  yearsExperience: string;
}

export interface ServiceOffering {
  slug: string;
  href: string;
  badge: string;
  title: string;
  shortDescription: string;
  fdeRoleFocus: string;
  deliverables: string[];
  keywords: string[];
}

export interface EngagementModel {
  title: string;
  badge: string;
  timeline: string;
  description: string;
  idealFor: string[];
}

export interface CaseBlueprint {
  category: string;
  title: string;
  problem: string;
  deployedSolution: string;
  stack: string[];
  impact: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brandName: 'Fieldline FDE',
  legalOrTeamName: 'Fieldline Forward Deployed Engineers',
  siteUrl: 'https://deployengineers.dev',
  tagline: 'Two Senior Forward Deployed Engineers for AI, Automations & Custom Apps',
  availabilityBadge: 'Available for Contract FDE Roles, Fractional Sprints & Side Projects',
  location: 'Remote Worldwide · Americas & Europe Timezones (UTC-5 to UTC+2)',
  contact: {
    email: 'hello@deployengineers.dev',
    bookingUrl: 'https://cal.com', // Replace with your Cal.com or Calendly link
    responseSla: 'Direct reply from an engineer within 24 hours',
  },

  seo: {
    defaultTitle:
      'Forward Deployed Engineers for Hire | AI, Workflow Automations & Custom Apps',
    titleTemplate: '%s | Fieldline Forward Deployed Engineers',
    defaultDescription:
      'Hire a battle-tested duo of Senior Forward Deployed Engineers (Deploy Engineers). We embed directly into your team to architect and ship production AI agents, workflow automations, and custom apps fast.',
    primaryKeywords: [
      'Forward Deployed Engineer',
      'Forward Deployed Engineers for hire',
      'Deploy Engineers',
      'Hire Deploy Engineer',
      'Forward Deployed AI Engineer',
      'Fractional Forward Deployed Engineer',
      'Contract Forward Deployed Software Engineer',
      'AI Automation Engineers',
      'Workflow Automation Developers',
      'Custom Internal Tools & AI Apps',
    ],
  },

  engineers: [
    {
      name: 'Gabriel Menendez',
      role: 'Senior Forward Deployed Engineer · AI & Systems Architecture',
      tagline:
        'Embeds with operators to turn messy manual workflows and fragmented APIs into reliable production software.',
      bio: 'Battle-tested full-stack and Forward Deployed Engineer specializing in rapid zero-to-one system delivery, LLM/agent pipelines, event-driven automations, and scalable web applications that solve concrete operational bottlenecks.',
      specialties: [
        'Forward Deployed AI & LLM Agents',
        'End-to-End Workflow Automation',
        'API & Legacy System Integrations',
        'Full-Stack Production Web Apps',
      ],
      stack: ['TypeScript', 'Python', 'Next.js / React', 'Node.js', 'PostgreSQL', 'OpenAI / Anthropic / Gemini', 'Docker & Cloud'],
      githubUrl: 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      yearsExperience: 'Senior+',
    },
    {
      name: 'Co-Founder & Partner Engineer',
      role: 'Senior Forward Deployed Engineer · Data, Automations & Product Delivery',
      tagline:
        'Bridges business logic and production engineering—shipping resilient data pipelines, internal tools, and customer-facing apps.',
      bio: 'Experienced Deploy Engineer focused on sitting directly alongside stakeholders, mapping operational bottlenecks, and deploying automated pipelines, RAG systems, and custom software without agency handoffs.',
      specialties: [
        'Operational Process Automation',
        'Data Pipelines & RAG Architecture',
        'Rapid MVP & Internal Portals',
        'Cloud Infrastructure & Reliability',
      ],
      stack: ['Python', 'TypeScript', 'FastAPI', 'React', 'Supabase / Postgres', 'n8n / Custom Workers', 'AWS / GCP'],
      githubUrl: 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      yearsExperience: 'Senior+',
    },
  ] satisfies EngineerProfile[],

  services: [
    {
      slug: 'ai-deploy-engineers',
      href: '/services/ai-deploy-engineers',
      badge: '01 · Forward Deployed AI',
      title: 'Forward Deployed AI & Agent Engineering',
      shortDescription:
        'We take AI out of slide decks and deploy working LLM pipelines, RAG search, document processors, and autonomous agents wired directly into your company data.',
      fdeRoleFocus:
        'Acting as embedded Forward Deployed AI Engineers: scoping high-ROI use cases, building evaluation harnesses, integrating domain data, and shipping guardrailed AI into daily operations.',
      deliverables: [
        'Production RAG & internal knowledge assistants grounded in your docs/SQL',
        'Automated document, invoice, ticket, and email triage pipelines',
        'Tool-calling AI agents integrated with Slack, CRM, ERP, and internal APIs',
        'LLM evaluation suites, latency optimization, and human-in-the-loop review UIs',
      ],
      keywords: [
        'Forward Deployed AI Engineer',
        'Hire AI Deploy Engineer',
        'Production LLM & Agent Implementation',
        'Custom RAG Engineer',
      ],
    },
    {
      slug: 'automation-engineers',
      href: '/services/automation-engineers',
      badge: '02 · Workflow Automations',
      title: 'Deploy Engineers for End-to-End Automations',
      shortDescription:
        'Eliminate repetitive copy-paste ops, brittle spreadsheets, and manual handoffs with resilient code-first and hybrid workflow automations.',
      fdeRoleFocus:
        'Embedding like in-house Deploy Engineers with your ops, sales, finance, or support teams to map every edge case and replace hours of manual work with reliable automated systems.',
      deliverables: [
        'Multi-system orchestration across HubSpot/Salesforce, Stripe, Notion, Slack, and ERPs',
        'Custom Python/TypeScript background workers, webhooks, and retry queues',
        'Hybrid n8n / Make / Temporal + custom code architectures built for scale',
        'Real-time alerting, audit logs, and dead-letter recovery dashboards',
      ],
      keywords: [
        'Workflow Automation Deploy Engineer',
        'Business Process Automation Developer',
        'API Integration Engineer for Hire',
        'AI Operations Automation',
      ],
    },
    {
      slug: 'custom-apps',
      href: '/services/custom-apps',
      badge: '03 · Custom Apps & Tools',
      title: 'Rapid Custom Apps, Portals & Internal Tools',
      shortDescription:
        'When off-the-shelf SaaS falls short, we architect, build, and deploy fast full-stack web apps, client portals, and AI-native MVPs in weeks.',
      fdeRoleFocus:
        'Operating as your two-person Forward Deployed product squad—owning database schema, backend APIs, clean UI, authentication, and cloud deployment end to end.',
      deliverables: [
        'Custom operational dashboards & back-office control panels',
        'Customer-facing portals, onboarding flows, and self-serve tools',
        'AI-native SaaS MVPs and side-project launches built cleanly from day one',
        'Database migrations, auth, role-based permissions, and CI/CD handover',
      ],
      keywords: [
        'Hire Full-Stack Deploy Engineers',
        'Custom Internal Tool Developers',
        'Rapid MVP & Web App Engineers',
        'Embedded Product Engineers',
      ],
    },
  ] satisfies ServiceOffering[],

  engagementModels: [
    {
      title: 'Fixed-Scope Side Project / Sprint',
      badge: 'Fastest ROI',
      timeline: '1 – 4 Weeks',
      description:
        'Have a concrete bottleneck, automation idea, or AI app you need shipped fast? We scope the exact outcome, embed asynchronously with your team, and deploy to production.',
      idealFor: [
        'Automating a painful manual ops or finance workflow',
        'Shipping an internal tool, AI copilot, or client portal',
        'Validating and launching a revenue-generating AI MVP',
      ],
    },
    {
      title: 'Fractional Forward Deployed Duo',
      badge: 'Ongoing Velocity',
      timeline: 'Part-Time Monthly Retainer',
      description:
        'Get two senior Deploy Engineers in your Slack and GitHub every week—continuously diagnosing bottlenecks, integrating tools, and shipping AI & automation upgrades.',
      idealFor: [
        'Growing companies without an internal AI/automation team',
        'Post-launch iteration across multiple business units',
        'Founders needing reliable technical execution alongside core product work',
      ],
    },
    {
      title: 'Contract Forward Deployed Engineer Roles',
      badge: 'Embedded Role',
      timeline: '1 – 6+ Month Contract',
      description:
        'Hiring Forward Deployed Software or AI Engineers to embed directly with your enterprise customers or internal stakeholders? Hire one or both of us on contract.',
      idealFor: [
        'AI & SaaS startups onboarding complex enterprise customers',
        'Custom customer integrations, data migrations, and field engineering',
        'Bridging product engineering and customer-facing technical delivery',
      ],
    },
  ] satisfies EngagementModel[],

  blueprints: [
    {
      category: 'AI Triage & ERP Sync',
      title: 'Unstructured Ops Inbox → Validated ERP Orders in 12 Seconds',
      problem:
        'Operations coordinators spent 25+ hours/week manually reading PDF purchase orders and messy emails, re-keying line items into an ERP, and chasing missing SKU details.',
      deployedSolution:
        'Embedded with the ops lead for 48 hours to capture edge cases. Deployed an LLM + deterministic schema extraction pipeline with confidence scoring, a lightweight human review queue for flagged anomalies, and direct ERP webhook sync.',
      stack: ['Python', 'TypeScript', 'Structured LLM Extraction', 'PostgreSQL', 'REST Webhooks'],
      impact: '88% straight-through automation · Zero lost orders · Shipped in 2.5 weeks',
    },
    {
      category: 'Customer-Facing FDE Integration',
      title: 'Multi-Tenant Onboarding & Custom Connector Engine',
      problem:
        'A B2B software team was losing enterprise deals because every customer had bespoke CRM schemas, SFTP dumps, and auth rules that core product engineers had no bandwidth to support.',
      deployedSolution:
        'Acted as contract Forward Deployed Engineers—designing a modular transformation layer, building 6 custom enterprise connectors, and shipping an internal deployment health dashboard.',
      stack: ['Node.js', 'TypeScript', 'Next.js', 'Queue Workers', 'Docker'],
      impact: 'Unblocked 6 enterprise rollouts · Cut onboarding from 6 weeks to 5 days',
    },
    {
      category: 'Internal AI App & Knowledge Ops',
      title: 'Field Support Copilot Grounded in Live SQL + Technical Manuals',
      problem:
        'Support and field engineers dug through 400+ PDFs, Notion runbooks, and SQL tables to answer urgent customer troubleshooting tickets.',
      deployedSolution:
        'Built and deployed a citation-backed hybrid search + read-only SQL tool-calling assistant inside Slack and a clean web UI, complete with accuracy evals.',
      stack: ['Hybrid RAG', 'pgvector', 'React', 'FastAPI', 'Slack API'],
      impact: '60% faster ticket resolution · 100% source-cited answers',
    },
  ] satisfies CaseBlueprint[],

  faqs: [
    {
      question: 'What exactly is a Forward Deployed Engineer (Deploy Engineer)?',
      answer:
        'Popularized by companies like Palantir, Ramp, and OpenAI, a Forward Deployed Engineer (FDE)—often called a Deploy Engineer—is a senior software engineer who embeds directly with stakeholders or customers instead of sitting behind layers of product managers. We diagnose messy real-world workflows, connect fragmented systems, write production code, and stay until the software creates measurable operational impact.',
    },
    {
      question: 'Why hire a 2-engineer Forward Deployed duo instead of a traditional dev agency or solo freelancer?',
      answer:
        'Dev agencies charge high overhead while handing your project to junior developers behind account managers. Solo freelancers can become a single point of failure across backend, frontend, AI, and infra. As two long-time engineering mates, we talk directly to you, peer-review every architecture decision, cover the full stack (AI, automations, backend, UI, cloud), and ship twice as fast with zero telephone game.',
    },
    {
      question: 'Are you open to smaller side projects and automations, or only full-time contracts?',
      answer:
        'Both. We actively take on high-impact side projects and fixed-scope sprints (1–4 weeks) where AI, workflow automations, or a custom app can solve a painful business issue—as well as part-time fractional retainers and contract Forward Deployed Engineer roles.',
    },
    {
      question: 'What kinds of problems are best suited for AI and workflow automations?',
      answer:
        'Any process where smart people are stuck acting like human routers: reading PDFs/emails to enter data elsewhere, reconciling spreadsheets across CRMs/ERPs, triaging support or sales inquiries, generating repetitive reports, or stitching together SaaS tools that do not talk to each other cleanly.',
    },
    {
      question: 'Who owns the code, infrastructure, and IP once you deploy?',
      answer:
        'You own 100% of the repository, prompts, workflows, documentation, and cloud infrastructure from day one. We deploy into your GitHub and cloud accounts (or transfer cleanly) with clear runbooks so your team is never locked in.',
    },
    {
      question: 'How fast can you start and ship a working first version?',
      answer:
        'We typically kick off within days of a quick discovery call. Following the Forward Deployed Engineering playbook, we aim to put a working end-to-end prototype in production against real data within the first 5 to 10 days, then harden and expand from there.',
    },
  ] satisfies FAQItem[],
};
