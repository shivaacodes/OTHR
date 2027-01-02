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
  title: 'Sanchara Works | WhatsApp-to-Excel Ops for Seafood & Spices in Kerala',
  description:
    'Built for Kerala seafood processing and spice blending, repacking or extract plants too busy for WhatsApp and paper registers, and too lean for a heavy ERP. Zero floor retraining, works with Excel, Tally and Vyapar.',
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

  // Verified social profiles
  socials: [
    {
      platform: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/shiva_sajay/',
      handle: '@shiva_sajay'
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shivasajay/',
      handle: 'shivasajay'
    }
  ] as SocialLink[],

  // Primary navigation focused directly on product + our two core sectors (Seafood & Spices)
  nav: [
    { label: 'Product', href: '/product' },
    { label: 'Seafood', href: '/seafood' },
    { label: 'Spices', href: '/spices' },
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

  // Two deeply focused Kerala sectors, each with its own live interactive pipeline
  industries: [
    {
      id: 'seafood',
      number: '01',
      title: 'Seafood Pre-Processing & Peeling Sheds',
      shortLabel: 'Seafood',
      summary:
        'Built for peeling sheds, harbour landing agents, pre-processing floors and export feeder units.',
      areas: [
        'Raw catch intake, count/kg & ice/temp hold checks',
        'Peeling yield & grade output (PDTO, PUD, HLSO)',
        'Glaze %, freezing & master carton packing logs',
        'Export traceability & 2-second lot recall'
      ]
    },
    {
      id: 'spices',
      number: '02',
      title: 'Spices, Blending & Extracts',
      shortLabel: 'Spices',
      summary:
        'Built for mid-sized spice repackers, graders, blenders and oil or oleoresin extractors.',
      areas: [
        'Raw lot & bulk sack intake locked to one Lot ID',
        'Input vs output yield & recovery % for blending or extraction',
        'Pouches or drums tied to COA/QC, MRP, expiry & FSSAI',
        'Tally & Vyapar reconciliation + 2-second batch recall'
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
