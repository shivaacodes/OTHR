# Sanchara Works

Official website of **Sanchara Works** — a business systems and operational automation company based in Kerala, India.

Built with **Astro 5**, **Tailwind CSS v4**, **TypeScript**, and **GSAP** (subtle scroll reveals respecting `prefers-reduced-motion`).

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Configuration & Integrations

Copy `.env.example` to `.env` and populate values as needed:

| Variable | Purpose | Required for live backend |
| :--- | :--- | :--- |
| `PUBLIC_SITE_URL` | Production domain used for canonical URLs, Open Graph URLs, and `sitemap.xml` | Recommended in production |
| `PUBLIC_CONTACT_PHONE` | Public phone number (`tel:` link) | Optional override |
| `PUBLIC_CONTACT_PHONE_DISPLAY` | Formatted phone display string | Optional override |
| `PUBLIC_WHATSAPP_NUMBER` | Digits-only WhatsApp number for `wa.me` links | Optional override |
| `RESEND_API_KEY` | Resend API key for `POST /api/inquiry` | Yes (for server email delivery) |
| `CONTACT_EMAIL_TO` | Recipient address for enquiry notifications | Yes (for server email delivery) |
| `CONTACT_EMAIL_FROM` | Verified sender address in Resend | Yes (for server email delivery) |
| `CF_TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile verification secret | No |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Optional cookie-less Cloudflare Web Analytics token | No |

### Inquiry Form Behaviour

The enquiry form posts to `/api/inquiry` (`functions/api/inquiry.ts`, Cloudflare Pages Function).

- If `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, and `CONTACT_EMAIL_FROM` are configured, submissions are validated server-side and delivered via Resend.
- If those variables are absent (or when previewing as a static build without Cloudflare Pages Functions), the form **does not fake success**. It surfaces an honest notice and offers one-click **WhatsApp**, **Email app**, and **Copy Details** actions with the validated brief prefilled.
