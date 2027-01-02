# Growthic Web Live (Headless Next.js + WordPress)

Production marketing website and headless CMS frontend for **Growthic**, built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS**, **Framer Motion**, and a **Headless WordPress** data layer.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (runs with --webpack)
npm run dev

# 3. Verify types, lint rules, tests, and production build
npx next typegen && npx tsc --noEmit
npm run lint
npm test
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

> **Note**: Always use `npm run dev` or `npm run build` so Next.js runs with `--webpack`. CI (`.github/workflows/ci.yml`) runs `npx next typegen`, `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build` using local stubs without any secrets or live WordPress access.

---

## Architecture & Routes

| Route | File Location | Description |
| :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Home: 3D cylinder Hero runway (`Hero.tsx`), Client Growth Showcase, Value Pillars, Why Choose Us, Services Stack, Case Studies Stack, Testimonials, and CTA Banner. |
| `/services` | `src/app/services/page.tsx` | Services hub with capability overview and editorial cards. |
| `/services/[slug]` | `src/app/services/[slug]/page.tsx` | Unified dynamic service route backed by `src/lib/services/registry.ts` and `ServicePageTemplate.tsx` for the 5 core solutions (`authority-building`, `content-engine`, `demand-acceleration`, `digital-presence`, `employer-branding`). Includes `digital-presence-2` permanent redirect and 404s for unknown slugs. |
| `/our-work` | `src/app/our-work/page.tsx` | Portfolio archive showcase. |
| `/our-work/[slug]` | `src/app/our-work/[slug]/page.tsx` | Modular case study deep-dives with metrics, charts, and proof artifacts. |
| `/about` | `src/app/about/page.tsx` | Agency story, interactive timeline, press mentions, and awards. |
| `/career` | `src/app/career/page.tsx` | Clothesline hero gallery, perks, team culture highlights, and open roles from WP (`awsm_job_openings`). |
| `/career/[slug]` | `src/app/career/[slug]/page.tsx` | Individual role details, structured `JobPosting` JSON-LD (when location/description exist), and application form (`/api/career/apply`). |
| `/team-and-culture` | `src/app/team-and-culture/page.tsx` | Spatial hero collage, culture video banner, values grid, social responsibility, and beliefs ticker. |
| `/blogs` | `src/app/blogs/page.tsx` | Editorial blog listing with real category filtering and search. |
| `/blogs/[slug]` | `src/app/blogs/[slug]/page.tsx` | Sanitized single article view (`sanitizeRichHtml`) with Yoast metadata and JSON-LD. |
| `/contact` | `src/app/contact/page.tsx` | Validated, rate-limited inquiry form (`/api/contact`) and Delhi office details. |

---

## Headless WordPress Integration

For full technical specifications, CPT schemas, rollout checklists, and API contracts, see [WORDPRESS_GUIDE.md](./WORDPRESS_GUIDE.md).

- **Data Connector**: `src/lib/wordpress.ts`
- **Sanitization**: `src/lib/sanitizeHtml.ts` (server-side HTML sanitization allowing only HTTPS YouTube/Vimeo embeds)
- **Form Submission Security**: `src/lib/wpSubmit.ts` & `src/lib/formSecurity.ts`
- **TypeScript Schemas**: `src/lib/types.ts`
- **Local Unconfigured Mock Data**: `src/lib/mockData.ts`

Copy `.env.local.example` to `.env.local` for CMS integration:

```env
WORDPRESS_API_URL=https://your-wordpress-domain.com
NEXT_PUBLIC_WORDPRESS_URL=https://your-wordpress-domain.com
WORDPRESS_PREVIEW_SECRET=your-preview-secret
WORDPRESS_SUBMISSION_SECRET=your-32-to-128-char-submission-secret
```

### CMS Reliability Policy (D3)
- **Mock data only when unconfigured locally**: `mockData.ts` is used only when `WORDPRESS_API_URL` is unset in local/non-production builds (`VERCEL_ENV !== "production"`). Production Vercel builds fail loudly if `WORDPRESS_API_URL` is missing.
- **Empty stays empty**: Empty CMS responses (`[]`) render explicit empty states rather than placeholder content.
- **Errors preserve last good cache**: Required CMS fetches enforce timeouts and brief retries before throwing so ISR keeps serving the last good cached page on transient outages.

---

## Design System & Shared UI

- **Palette (`src/app/globals.css`, `tailwind.config.ts`)**: Light editorial surfaces (`--color-surface: 255 255 255`, `--color-surface-subtle`, `--color-surface-sky`), deep obsidian accents (`--color-brand-navy` / `#091535`), `#2200FF` (`text-hero-accent`) strictly for italic serif accents and service titles, and `#2E5EF0` (`text-brand` / `bg-brand`) for buttons, links, icons, and UI elements.
- **Typography**: `Geist` (`font-sans`, weight 500 for inner-page and section headings; 700 for Home hero H1) paired with `Inria Serif` (`font-serif italic`) accents.
- **Shared Primitives**: `PageHero`, `SectionHeading`, `Button`, `Eyebrow`, `Marquee`, `AmbientVideo`, and `ServicePageTemplate`.
- **Token Enforcement**: `eslint.config.mjs` enforces `growthic/no-raw-hex` and `growthic/no-arbitrary-px-text` across `src/components/` and `src/app/`.
