# Vinay Label & Laser — Website

Premium Next.js (App Router) site for Vinay Label & Laser, a Delhi-based
label, garment tag and laser solutions manufacturer.

## Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React icons

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in your real WhatsApp/phone/email
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

## Deployment checklist

Before this goes live, work through this list — it's the difference
between "the build passes" and "a real customer can actually use this."

**Blocking (site won't work correctly for visitors until done):**
- [ ] Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO_EMAIL` — see
      "Setting up the contact form" below. Without these, form submissions
      fail with a visible error message instead of sending.
- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_PHONE_NUMBER` to
      real numbers — right now the WhatsApp button and Call links point to
      placeholder digits.
- [ ] Update `site.url` in `data/site.ts` to your real domain once you have
      one — it's used in canonical URLs, the sitemap, Open Graph tags and
      schema.org data, all of which are wrong while it's a placeholder.

**Should do before a public launch (site works, but looks/reads unfinished):**
- [ ] Replace the placeholder SVGs in `public/images/` with real product
      photography (same filenames, or update `data/products.ts` /
      `data/gallery.ts`).
- [ ] Double check every FAQ, city and product description in `data/` for
      accuracy — this content was written to be genuinely useful and
      non-generic, but it was written without your direct review, so a
      pass to confirm details (service areas, materials, claims) is worth
      doing before it's public.

**Already handled, nothing to do:**
- [x] Fonts — restored to real `next/font/google` (Fraunces / Inter /
      JetBrains Mono). This sandbox couldn't reach fonts.googleapis.com to
      test the build end-to-end, so I verified it a different way: `npx tsc
      --noEmit` and `eslint` both pass clean across the whole codebase, and
      the only build errors were the three expected font-fetch failures
      (confirmed nothing else is broken). It'll build normally the moment
      it runs somewhere with normal internet access — which every real host,
      including Vercel, has.
- [x] Contact form + quote modal send real email via Gmail SMTP.
- [x] `.env.local` is gitignored — safe to commit the rest of the repo.

## Important implementation notes

1. **Product imagery**: all images in `public/images/` are placeholder
   graphics generated to match the brand's colour system — they are stand-ins
   for real product photography, not real photos. Replace them with actual
   photography of your labels, tags and laser work (same filenames, or update
   the `image`/`gallery` fields in `data/products.ts` and `data/gallery.ts`).

2. **Forms**: both the quote modal and the contact form send real email —
   see "Setting up the contact form" below.

## Setting up the contact form

Form submissions (quote modal + contact page) are sent by email through
your own Gmail account via `app/api/enquiry/route.ts`, using
[Nodemailer](https://nodemailer.com). No third-party service or account is
required beyond Gmail itself.

**1. Turn on 2-Step Verification on the Gmail account you want to send from**
(if it isn't already) — this is required before Google will let you create
an App Password: https://myaccount.google.com/security

**2. Create an App Password:**
- Go to https://myaccount.google.com/apppasswords
- Sign in again if asked
- Under "App name", type something like `Vinay Label Website` and click
  **Create**
- Google shows you a 16-character password (four groups of four letters,
  e.g. `abcd efgh ijkl mnop`) — copy it. You won't be able to see it again,
  but you can revoke and generate a new one anytime from the same page.

**3. Add it to your environment variables.** Copy `.env.local.example` to
`.env.local` and fill in:

```bash
GMAIL_USER=youraddress@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop   # the 16 characters, no spaces
CONTACT_TO_EMAIL=youraddress@gmail.com  # optional, defaults to GMAIL_USER
```

Use the 16-character App Password here — **not** your normal Gmail login
password; Google blocks direct-password SMTP login for security.

**4. When deploying** (e.g. to Vercel), add the same three variables under
your project's Environment Variables settings — `.env.local` is never
uploaded or read in production.

**What happens on submit:** the form posts to `/api/enquiry`, which sends a
formatted email to `CONTACT_TO_EMAIL` with all the fields, the uploaded
design file as an attachment (if any, max 8MB), and `Reply-To` set to the
customer's email so you can hit reply directly. A hidden honeypot field
silently rejects the most basic bot spam. If the email variables aren't
set, the API returns a clear error instead of a fake "success" message.

**Gmail sending limits:** a personal Gmail account can send roughly 500
emails/day, which is far more than a contact form needs. If you outgrow
that, switch to a transactional provider like Resend or Google Workspace's
SMTP relay — only `app/api/enquiry/route.ts` would need to change.

## Deploying to Vercel

Vercel is the natural host for a Next.js site — it's built by the same
team and requires no server config.

1. Push this project to a GitHub repo (`.env.local` won't be included,
   it's gitignored).
2. Go to https://vercel.com, sign in, and import the repo — it auto-detects
   Next.js and needs no build configuration.
3. Before the first deploy (or right after, then redeploy), add the
   environment variables from `.env.local.example` under **Project
   Settings → Environment Variables**: `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
   `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`,
   `NEXT_PUBLIC_PHONE_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`.
4. Deploy. Vercel's build servers have normal internet access, so the
   Google Fonts fetch that can't be tested in this dev sandbox will resolve
   automatically.
5. Once you have a real domain, point it at the Vercel project (Project
   Settings → Domains) and update `site.url` in `data/site.ts` to match,
   then redeploy — this keeps canonical URLs, the sitemap and Open Graph
   tags accurate.

## Local SEO architecture

The site includes a deliberately curated local SEO layer, not an
auto-generated one:

- `data/locations.ts` — 6 cities: Delhi and Uttam Nagar (the real business
  address), plus Noida, Gurgaon, Ghaziabad and Faridabad as genuine Delhi
  NCR service areas. Each has `indexable: true/false` — only indexable
  cities are routed, linked, and included in the sitemap.
- `data/states.ts` — Delhi, Haryana and Uttar Pradesh only. Punjab and
  Rajasthan were deliberately left out: a small Uttam Nagar-based workshop
  can't realistically service them, and generating pages for them would be
  exactly the low-value doorway-page pattern this architecture avoids.
- `data/localityProducts.ts` — 7 hand-written city × product combination
  pages (e.g. `/locations/delhi/woven-labels`, `/locations/gurgaon/garment-labels`).
  Each has its own intro, local angle and FAQs — not templated duplicates.
  The dynamic route at `app/locations/[city]/[product]` only serves what's
  in this file; any other city/product combination correctly 404s rather
  than fabricating a thin page on the fly.
- `data/services.ts` — 4 standalone services (laser cutting, laser
  engraving, custom label manufacturing, custom tag manufacturing) framed
  around process and engagement rather than the product itself, so they
  don't duplicate the `/products/*` pages.
- Reusable SEO components live in `components/seo/` (`SeoHero`,
  `LocationIntro`, `ServiceAreas`, `Applications`, `OrderProcess`,
  `LocalFaq` with FAQPage schema, `RelatedLocations`, `RelatedProducts`,
  `QuoteCTA`).
- `app/sitemap.ts` only includes indexable cities/states and the curated
  locality combos — nothing thin gets indexed.
- `Breadcrumb` now emits `BreadcrumbList` JSON-LD on every page it's used.

**Before adding new city/product pages**, run the validation check from the
brief: does this page have unique useful information, genuine search
intent, and something beyond swapping a location name into a template? If
not, don't add it to `localityProducts.ts`.

## Project structure

```
app/            routes (home, about, products, products/[slug], gallery, contact, legal)
components/     reusable UI components
data/           site config, product catalogue, gallery items
lib/            small utilities
public/images/  placeholder product imagery
```
