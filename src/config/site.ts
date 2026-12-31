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
    'Sanchara Works builds practical software and operational automation for seafood peeling sheds and feeder units, spice traders and packers, cashew units, food distribution, dry fruits and logistics businesses in Kerala, India.',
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

  // Primary navigation (3 focused customer-POV destinations; CTA handles pilot enquiries)
  nav: [
    { label: 'How It Works', href: '/product' },
    { label: 'Industries', href: '/industries' },
    { label: 'About', href: '/about' }
  ],

  // Four core service areas
  services: [
    {
      id: 'workflow-automation',
      number: '01',
      title: 'Workflow Automation',
      shortLabel: 'Workflow Automation',
      summary: 'Stop chasing routine updates, approvals and late tasks by hand.',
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
      summary: 'Turn photos, bills, voice notes and paper slips into searchable records.',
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
      summary: 'Practical tools that work alongside your existing spreadsheets.',
      detail:
        'Off-the-shelf software rarely matches how a real office, godown or processing floor works. We build clean, easy-to-use tools around your daily tasks so cleaner information flows into your records and sheets.',
      outcomes: [
        'Simple screens built separately for staff and owners',
        'Structured records that export cleanly to Excel',
        'Clear summaries made for daily decisions'
      ]
    },
    {
      id: 'system-integration',
      number: '04',
      title: 'System Integration',
      shortLabel: 'System Integration',
      summary: 'Keep spreadsheets, messages and business records in sync without retyping.',
      detail:
        'You do not need to throw away everything you already use. We connect WhatsApp, spreadsheets, accounting tools and databases so data is entered once and stays up to date everywhere.',
      outcomes: [
        'Data synced between sheets, databases and other apps',
        'Automatic WhatsApp and email updates to the right people',
        'Clear history showing what updated and if anything failed'
      ]
    }
  ] as ServiceItem[],

  // Target industries ordered by Kerala operational priority: 1. Seafood, 2. Spices, 3. Cashew, then distribution & logistics
  industries: [
    {
      id: 'seafood',
      number: '01',
      title: 'Seafood Pre-Processing & Trade',
      shortLabel: 'Seafood Units',
      summary:
        'Built for peeling sheds, landing agents, pre-processing and feeder units across Aroor, Chandiroor and Kochi.',
      areas: [
        'Harbour landing & agent intake',
        'Species, count & weight tracking',
        'Peeling shed yield logs',
        'Ice & quality check slips',
        'Lot traceability to dispatch'
      ]
    },
    {
      id: 'spices',
      number: '02',
      title: 'Spices & Agricultural Trade',
      shortLabel: 'Spices & Agri',
      summary:
        'Built for mid-sized spice traders, brokers, grading and packing units across Ernakulam and Idukki.',
      areas: [
        'Raw spice lot & estate intake',
        'Moisture & grade checks',
        'Supplier & broker records',
        'Batch cleaning & packing logs',
        'Dispatch & trade paperwork'
      ]
    },
    {
      id: 'cashew',
      number: '03',
      title: 'Cashew Processing & Trading',
      shortLabel: 'Cashew Processing',
      summary:
        'From raw cashew procurement and grading floors to batch records and dispatch around Kollam and across Kerala.',
      areas: [
        'Raw cashew intake',
        'Supplier & purchase records',
        'Weight & grade tracking',
        'Processing & batch records',
        'Stock movement & dispatch'
      ]
    },
    {
      id: 'food-distribution',
      number: '04',
      title: 'Food Import & Distribution',
      shortLabel: 'Food Distribution',
      summary: 'Track goods receiving, warehouse transfers and order fulfilment without retyping slips.',
      areas: [
        'Goods receiving',
        'Purchase & stock records',
        'Warehouse transfers',
        'Order processing',
        'Distribution documentation'
      ]
    },
    {
      id: 'dry-fruits',
      number: '05',
      title: 'Dry Fruits & Imported Nuts',
      shortLabel: 'Dry Fruits & Nuts',
      summary: 'Manage bulk receiving, repacking inventory and wholesale orders cleanly.',
      areas: [
        'Bulk goods receiving',
        'Product & supplier records',
        'Grade & quantity tracking',
        'Repacking & inventory',
        'Wholesale order processing'
      ]
    },
    {
      id: 'logistics',
      number: '06',
      title: 'Logistics & Distribution',
      shortLabel: 'Logistics & Supply',
      summary: 'Coordinate dispatches, delivery updates and job documents with fewer calls.',
      areas: [
        'Dispatch records',
        'Delivery coordination',
        'Operational updates',
        'Document management',
        'Workflow tracking'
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
