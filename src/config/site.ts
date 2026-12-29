/**
 * Sanchara Works — Central Site Configuration
 * Business systems and operational automation, Kerala, India.
 *
 * Update contact details via environment variables where possible.
 * Leave `socials` empty until official Sanchara Works profiles are live.
 */

export interface SocialLink {
  platform: 'linkedin' | 'x' | 'github' | 'instagram';
  label: string;
  url: string;
  handle: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  detail: string;
  outcomes: string[];
}

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  areas: string[];
}

export const siteConfig = {
  name: 'Sanchara Works',
  legalName: 'Sanchara Works',
  tagline: 'We build systems that make business operations work better.',
  title: 'Sanchara Works | Business Systems & Operational Automation',
  description:
    'Sanchara Works builds practical software, workflow automation and connected business systems for import-export, logistics and retail operations.',
  category: 'Business Systems & Operational Automation',

  // Set PUBLIC_SITE_URL when your production domain is connected (e.g. https://sancharaworks.com).
  // Kept empty by default so no unverified domain is emitted into canonical tags or schemas.
  url: (import.meta.env.PUBLIC_SITE_URL || '').replace(/\/$/, ''),

  // Existing contact details carried over from repository configuration.
  // Replace with dedicated Sanchara Works business contact info via env vars when ready.
  contactEmail: import.meta.env.CONTACT_EMAIL_TO || 'shivasajay23@gmail.com',
  contactPhone: import.meta.env.PUBLIC_CONTACT_PHONE || '+91 9995228904',
  contactPhoneDisplay: import.meta.env.PUBLIC_CONTACT_PHONE_DISPLAY || '+91 99952 28904',
  contactPhoneTel: `tel:${(import.meta.env.PUBLIC_CONTACT_PHONE || '+919995228904').replace(/\s+/g, '')}`,
  whatsappNumber: (import.meta.env.PUBLIC_WHATSAPP_NUMBER || '919995228904').replace(/\D/g, ''),
  whatsappPrefill:
    "Hi Sanchara Works, I'd like to discuss an operational workflow in my business.",

  location: 'Kerala, India',
  locationShort: 'Kerala, IN',
  region: 'Kochi, Kerala, India',
  copyrightYear: 2026,

  // Only list verified, live Sanchara Works social URLs here.
  socials: [] as SocialLink[],

  // Primary navigation
  nav: [
    { label: 'What We Do', href: '/#what-we-do' },
    { label: 'Industries', href: '/#industries' },
    { label: 'Approach', href: '/#approach' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' }
  ],

  // Four core service areas
  services: [
    {
      id: 'workflow-automation',
      number: '01',
      title: 'Workflow Automation',
      shortLabel: 'Workflow Automation',
      summary: 'Automate repetitive operational tasks, approvals, notifications and information transfers.',
      detail:
        'When staff spend hours forwarding updates, chasing confirmations or copying status between channels, delays become routine. We map those handoffs and automate the predictable parts while keeping exceptions visible to the right person.',
      outcomes: [
        'Scheduled status updates and exception alerts',
        'Structured approval steps with clear ownership',
        'Reliable handoffs between teams without repeated calls'
      ]
    },
    {
      id: 'document-data-systems',
      number: '02',
      title: 'Document & Data Systems',
      shortLabel: 'Document & Data Systems',
      summary: 'Convert unstructured documents, messages and manual records into structured, searchable business information.',
      detail:
        'Critical operational history often sits inside WhatsApp threads, handwritten sheets, PDFs and shared folders. We organise intake, validation and storage so records can be verified quickly and found months later without digging through chats.',
      outcomes: [
        'Guided capture from messages, photos and forms',
        'Validation checks with human review for uncertain entries',
        'Searchable record archives linked to original evidence'
      ]
    },
    {
      id: 'operational-software',
      number: '03',
      title: 'Operational Software',
      shortLabel: 'Operational Software',
      summary: 'Build internal applications and workflow-specific tools for teams that have outgrown spreadsheets and disconnected systems.',
      detail:
        'Generic tools rarely fit how a trade desk, warehouse or processing floor actually runs. We build focused internal software around your roles, registers and decision points so daily work stays fast and consistent.',
      outcomes: [
        'Role-appropriate views for floor staff and management',
        'Central operational registers replacing scattered spreadsheets',
        'Clean reporting designed around everyday decisions'
      ]
    },
    {
      id: 'system-integration',
      number: '04',
      title: 'System Integration',
      shortLabel: 'System Integration',
      summary: 'Connect existing tools, databases, communication platforms and business applications so information moves reliably between systems.',
      detail:
        'Most businesses do not need to replace everything they already use. We bridge messaging platforms, spreadsheets, accounting exports and internal databases so information is entered once and stays consistent everywhere.',
      outcomes: [
        'Structured sync between spreadsheets, databases and tools',
        'Connected WhatsApp, email and internal notification flows',
        'Auditable logs showing what moved, when and where it failed'
      ]
    }
  ] as ServiceItem[],

  // Initial priority industries
  industries: [
    {
      id: 'import-export',
      number: '01',
      title: 'Import & Export',
      shortLabel: 'Import & Export',
      summary: 'Systems for documentation, shipment coordination, record management and operational visibility.',
      areas: [
        'Shipment documentation tracking',
        'Purchase and sales record systems',
        'Document collection and verification',
        'Operational data capture',
        'Export workflow tracking',
        'Information retrieval and reporting'
      ]
    },
    {
      id: 'logistics-supply-chain',
      number: '02',
      title: 'Logistics & Supply Chain',
      shortLabel: 'Logistics & Supply Chain',
      summary: 'Tools for tracking operational activity, coordinating teams and managing information across processes.',
      areas: [
        'Movement and milestone tracking',
        'Operational status updates',
        'Delivery coordination',
        'Document and proof-of-delivery management',
        'Workflow automation',
        'Exception notifications'
      ]
    },
    {
      id: 'retail-distribution',
      number: '03',
      title: 'Retail & Distribution',
      shortLabel: 'Retail & Distribution',
      summary: 'Software for stock workflows, order processing, reporting and internal business coordination.',
      areas: [
        'Stock and inventory workflows',
        'Sales and order processing',
        'Internal branch coordination',
        'Reporting and operational visibility',
        'Repetitive administrative task automation'
      ]
    }
  ] as IndustryItem[],

  // Cloudflare Analytics & Security
  analytics: {
    cloudflareToken: import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN || null
  },
  turnstile: {
    siteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || null
  }
};

export function getWhatsappUrl(customMessage?: string): string {
  const message = customMessage || siteConfig.whatsappPrefill;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
