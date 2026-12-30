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
    'Sanchara Works builds simple software and automation that helps import-export, logistics and retail businesses cut manual work and keep daily records organised.',
  category: 'Business Systems & Operational Automation',

  // Set PUBLIC_SITE_URL in Cloudflare when your Pages or custom domain is attached.
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://sanchara.shivasajay007.workers.dev').replace(/\/$/, ''),

  // Optional Google Search Console verification token (PUBLIC_GSC_VERIFICATION)
  gscVerification: import.meta.env.PUBLIC_GSC_VERIFICATION || null,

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

  // Primary navigation (each item points to its own focused page)
  nav: [
    { label: 'Product', href: '/product' },
    { label: 'Industries', href: '/industries' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/#contact' }
  ],

  // Four core service areas
  services: [
    {
      id: 'workflow-automation',
      number: '01',
      title: 'Workflow Automation',
      shortLabel: 'Workflow Automation',
      summary: 'Stop doing the same updates, reminders and follow-ups by hand.',
      detail:
        'When your staff spend hours forwarding messages, chasing approvals or copying updates between groups, work slows down. We automate the routine steps and alert the right person when something needs attention.',
      outcomes: [
        'Automatic updates and late-task alerts',
        'Simple approvals so everyone knows what is cleared',
        'Fewer repeated phone calls between teams'
      ]
    },
    {
      id: 'document-data-systems',
      number: '02',
      title: 'Document & Data Systems',
      shortLabel: 'Document & Data Systems',
      summary: 'Turn photos, bills, voice notes and paper logs into clean, searchable records.',
      detail:
        'Important details often get buried in WhatsApp chats, handwritten books and random folders. We put everything into one organised place so records are checked once and easy to find later.',
      outcomes: [
        'Easy entry from messages, photos and simple forms',
        'Quick staff check whenever a number looks unclear',
        'Every record linked to its original photo or bill'
      ]
    },
    {
      id: 'operational-software',
      number: '03',
      title: 'Operational Software',
      shortLabel: 'Operational Software',
      summary: 'Custom internal tools for teams that have outgrown Excel sheets.',
      detail:
        'Off-the-shelf software rarely matches how a real office, godown or processing floor works. We build clean, easy-to-use tools around your daily tasks and staff roles.',
      outcomes: [
        'Simple screens built separately for staff and owners',
        'One live register instead of scattered Excel files',
        'Clear summaries made for daily decisions'
      ]
    },
    {
      id: 'system-integration',
      number: '04',
      title: 'System Integration',
      shortLabel: 'System Integration',
      summary: 'Make your existing tools, sheets and messages talk to each other.',
      detail:
        'You do not need to throw away everything you already use. We connect WhatsApp, spreadsheets, accounting tools and databases so data is entered once and stays up to date everywhere.',
      outcomes: [
        'Data synced between sheets, databases and other apps',
        'Automatic WhatsApp and email updates to the right people',
        'Clear history showing what updated and if anything failed'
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
      summary: 'Keep shipment papers, purchase logs and export updates in one place.',
      areas: [
        'Shipment document tracking',
        'Purchase and sales logs',
        'Checking and filing papers',
        'Daily data capture',
        'Export step tracking',
        'Quick search and reports'
      ]
    },
    {
      id: 'logistics-supply-chain',
      number: '02',
      title: 'Logistics & Supply Chain',
      shortLabel: 'Logistics & Supply Chain',
      summary: 'Track loads, deliveries and delays without constant phone calls.',
      areas: [
        'Load and delivery tracking',
        'Automatic status updates',
        'Team coordination',
        'Delivery slips and proof',
        'Routine task automation',
        'Alerts when something is delayed'
      ]
    },
    {
      id: 'retail-distribution',
      number: '03',
      title: 'Retail & Distribution',
      shortLabel: 'Retail & Distribution',
      summary: 'Stay on top of stock, orders and branch updates from one screen.',
      areas: [
        'Stock and godown tracking',
        'Sales and order lists',
        'Branch coordination',
        'Daily sales and stock summaries',
        'Less manual paperwork'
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
