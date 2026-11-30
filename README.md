# Ngọc Hạnh NT Landing Page

A company landing page and quote request website for **Công ty TNHH Ngọc Hạnh NT** (`ngochanh-landing`), operating since 2013 in **heavy construction machinery repair** (excavators, bulldozers, loaders, rollers, dump trucks) and **excavation / earthworks contracting** (foundation digging, site leveling, demolition, civil infrastructure) in Nha Trang and across Khánh Hòa Province, Vietnam.

---

## 1. Business Profile & Content Configuration

Company details and site copy are centralized in `src/constants/company.ts` and `src/constants/content.ts`:

- **Legal Name:** Công ty TNHH Ngọc Hạnh NT (`Ngọc Hạnh NT`)
- **Founded:** 2013
- **Address:** Vĩnh Xuân, Vĩnh Thái, Nha Trang, Khánh Hòa, VN
- **Phone:** `0905 269 595` (`+84905269595`)
- **Email:** `dntnngockhanh@yahoo.com.vn`
- **Service Areas:** Nha Trang, Cam Ranh, Ninh Hòa, Diên Khánh, Cam Lâm, Vạn Ninh (plus other areas)

---

## 2. Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, with `cacheComponents: true` and `partialPrefetching: true` enabled in `next.config.ts`)
- **UI Library:** React `19.3.0`, React DOM `19.3.0`
- **Language:** TypeScript `^5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` + `@tailwindcss/turbopack`
- **Icons & Fonts:** `lucide-react`, `@fontsource/barlow-condensed` (600, 700, 800), `@fontsource/be-vietnam-pro` (400, 500, 600, 700)
- **Email / Cloud:** `@aws-sdk/client-sesv2` (email delivery via Amazon SES on AWS Amplify Hosting), `server-only`
- **Linting & Package Manager:** ESLint `^9` (`eslint-config-next`), Yarn `1.22.22`, Node.js `>=20.9.0 <23`

---

## 3. Directory Structure

```text
.
├── amplify.yml                     # AWS Amplify CI/CD build configuration
├── next.config.ts                  # Next.js config (Turbopack, cacheComponents)
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript config (alias @/* -> ./src/*)
├── .env.example                    # Environment variable template (SITE_URL, SES, CONTACT_TO_EMAIL)
├── docs/
│   ├── aws-ses-setup.md            # Amazon SES & Amplify IAM compute role setup guide
│   ├── image-credits.md            # Stock image suggestions and licensing notes
│   └── brand/                      # SVG/PNG brand logo assets and usage guidelines
├── public/images/                  # Photos displayed on the landing page
├── tests/
│   └── e2e_smoke.py                # Python Playwright E2E smoke test suite
└── src/
    ├── app/
    │   ├── layout.tsx              # Root layout, SEO metadata, OpenGraph, skip-link (#noi-dung)
    │   ├── page.tsx                # Home page composing all sections + JSON-LD
    │   ├── globals.css             # Tailwind v4 @theme tokens, focus-visible, reduced-motion
    │   ├── actions/contact.ts      # Server Action handling contact form submissions
    │   ├── robots.ts               # Generates /robots.txt (including AI crawler rules)
    │   ├── sitemap.ts              # Generates /sitemap.xml
    │   └── llms.txt/route.ts       # /llms.txt endpoint exposing structured plain-text info for LLMs
    ├── components/
    │   ├── sections/               # Landing page section components (13 files)
    │   └── ui/                     # Reusable UI primitives (12 files)
    ├── constants/
    │   ├── company.ts              # Company metadata
    │   ├── content.ts              # Navigation, services, areas, FAQ, and footer content
    │   ├── enums.ts                # Shared enums (SectionId, ServiceType, Region, etc.)
    │   ├── images.ts               # Mapping from ImageSlot to public/images/ assets
    │   └── logo.ts                 # Logo configuration
    ├── lib/
    │   ├── contact-validation.ts   # Contact form validation & bot detection helpers
    │   ├── mailer.ts               # AWS SESv2 email builder and sender
    │   ├── structured-data.ts      # Schema.org JSON-LD builder (Business + FAQPage)
    │   └── utils.ts                # Shared utilities (cn, toHash, getPhoneHref, toJsonLd, etc.)
    └── types/
        ├── contact.ts              # Contact form types (ContactRequest, ContactState, etc.)
        └── content.ts              # Content and company info interfaces
```

---

## 4. Core Features & Architecture

### 4.1. Landing Page Sections (`src/app/page.tsx`)
The home page renders the following sections in order:
1. `Header`: Sticky navigation bar with logo, desktop/mobile navigation (native `<details>` menu on mobile), quick-call button, and quote CTA.
2. `Hero`: Main banner with key highlights (`HERO_STATS`: established 2013, on-site mobile repair, province-wide service in Khánh Hòa).
3. `About`: Company overview paired with 3 image slots (`about-mechanic`, `about-team`, `about-site`).
4. `Repair`: 6 machinery repair categories (`REPAIR_SERVICES`: diesel engines, hydraulics, undercarriage & tracks, welding/machining, electrical/sensors, mobile on-site repair).
5. `Construction`: 6 earthworks/excavation service categories (`CONSTRUCTION_SERVICES`: foundation excavation, trenching, site leveling, demolition, debris hauling, civil infrastructure).
6. `Clients`: 6 target customer segments (`CLIENT_GROUPS`).
7. `CtaBand`: Call-to-action banner.
8. `Projects`: Recent projects showcase.
9. `Testimonials`: Component implemented, currently commented out in `src/app/page.tsx` pending real customer quotes.
10. `Faq`: 5 frequently asked questions (`FAQ_ITEMS`) rendered as accordions.
11. `Contact` & `ContactForm`: Direct contact information alongside the quote request form.
12. `Footer`: Service summary, contact links, and company details.

### 4.2. Contact Form & Anti-Spam Flow
- `ContactForm` (`src/components/sections/ContactForm.tsx`) uses React's `useActionState` to invoke the `submitContact` Server Action (`src/app/actions/contact.ts`).
- `parseContactForm` (`src/lib/contact-validation.ts`) validates:
  - Name (required, max 80 characters).
  - Vietnamese phone number matching `/^(\+84|84|0)\d{9,10}$/` after stripping spaces, dots, and hyphens.
  - Service (`ServiceType` enum) and Region (`Region` enum).
  - Work description (optional, max 1000 characters).
- Bot protection (`isLikelyBot`): checks a hidden honeypot field (`website`) and enforces a minimum fill duration (`MIN_FILL_TIME_MS = 3000` ms). Suspected bots receive a silent fake-success response without triggering email delivery.
- Email delivery (`src/lib/mailer.ts`):
  - Uses `SESv2Client` (`@aws-sdk/client-sesv2`) authenticated via AWS Amplify's IAM compute role (no static AWS access keys in code or env vars).
  - If `SES_REGION` or `SES_FROM_EMAIL` is unset, delivery returns `DeliveryStatus.Skipped` and logs the request server-side with the phone number masked.

### 4.3. SEO, Accessibility & AI Search Readiness
- **Metadata (`src/app/layout.tsx`):** Configures `metadataBase`, Vietnamese title/description/keywords, canonical `/`, OpenGraph (`vi_VN`), Twitter Card (`summary_large_image`), and `robots: { index: true, follow: true }`.
- **Structured Data (`src/lib/structured-data.ts`):** Embeds a JSON-LD `@graph` containing `HomeAndConstructionBusiness` (with `OfferCatalog` and `areaServed`) and `FAQPage` (5 questions).
- **Crawlers & LLMs:**
  - `/robots.txt` (`src/app/robots.ts`): allows `*` and AI crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`), referencing `sitemap.xml`.
  - `/sitemap.xml` (`src/app/sitemap.ts`): exposes the canonical site URL and `COMPANY.lastUpdated`.
  - `/llms.txt` (`src/app/llms.txt/route.ts`): serves a plain-text Markdown summary of company details and services for LLMs.
- **Accessibility:** Sets `lang="vi"`, provides a skip-link to `#noi-dung`, binds `aria-invalid`/`aria-describedby`/`role="status"` on form controls, styles `:focus-visible`, and respects `prefers-reduced-motion`.

---

## 5. Design System

Defined in `src/app/globals.css` and `docs/brand/README.md`:
- **Color Palette:**
  - Charcoal Ink (`--color-ink`): `#1b2326` (primary text, dark surfaces, `themeColor`)
  - Construction Yellow (`--color-accent`): `#ffd60a` (primary CTAs, brand highlights)
  - Light Stone (`--color-stone`): `#f7f7f5`
  - Muted Slate (`--color-muted`): `#5a6266`
  - Ochre (`--color-ochre`): `#8a6d00`
- **Typography:**
  - Display / Headings (`--font-display`): `Barlow Condensed`
  - Body (`--font-sans`): `Be Vietnam Pro`

---

## 6. Environment, Build & Testing

### 6.1. Environment Variables (`.env.example`)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production base URL without trailing slash (defaults to `http://localhost:3000`) |
| `SES_REGION` | AWS region for Amazon SES (e.g. `ap-southeast-1`) |
| `SES_FROM_EMAIL` | Verified sender email address in SES |
| `CONTACT_TO_EMAIL` | Recipient email address (defaults to `COMPANY.email`) |

### 6.2. Scripts (`package.json`)
- `yarn dev`: Start Next.js development server
- `yarn build`: Build production bundle
- `yarn start`: Run production server
- `yarn tsc`: Type-check with `tsc --noEmit`
- `yarn lint`: Run ESLint

### 6.3. AWS Amplify Deployment (`amplify.yml`)
- `preBuild`: `yarn install --frozen-lockfile`, `yarn tsc`, `yarn lint`
- `build`: Exports `NEXT_PUBLIC_*`, `SES_*`, and `CONTACT_TO_EMAIL` variables to `.env.production`, then runs `yarn build`
- `artifacts`: `.next` directory

### 6.4. E2E Smoke Tests (`tests/e2e_smoke.py`)
Python Playwright script (`python3 -I tests/e2e_smoke.py [base_url]`) verifying 11 checks:
1. Page HTTP `200`, `lang="vi"`, single `<h1>`, and valid heading hierarchy.
2. Navigation anchors (`#sua-chua`, `#thi-cong`, `#du-an`, `#gioi-thieu`, `#lien-he`) and no broken `#` links.
3. Skip-link focusability and target (`#noi-dung`) on `Tab`.
4. `<details>` accordion toggling in Construction and FAQ sections.
5. Contact form error validation and successful submission (after waiting past `MIN_FILL_TIME_MS`).
6. JSON-LD schema presence (`HomeAndConstructionBusiness` and `FAQPage` with 5 items).
7. HTTP `200` responses for `/robots.txt`, `/sitemap.xml`, and `/llms.txt`.
8. Zero horizontal overflow at `360px`, `390px`, `768px`, and `1280px`.
9. Touch target height `>= 44px` at `390px` viewport width.
10. Zero browser console or page errors.
11. WCAG color contrast checks across desktop (`1280px`) and mobile (`390px`).

---

## 7. Current Status & Pending Items

- **Projects (`PROJECTS` in `src/constants/content.ts`):** Currently populated with placeholder titles (`[Tên công trình]`), marked with a `TODO` to replace with real project details and photos.
- **Testimonials (`Testimonials` in `src/app/page.tsx`):** Commented out until authentic customer testimonials are available.
- **Email Delivery:** Runs in log-only mode (`DeliveryStatus.Skipped`) until `SES_REGION` and `SES_FROM_EMAIL` are configured in the deployment environment.
