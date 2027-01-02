# Headless WordPress Integration Guide — Growthic

This guide outlines how the Headless WordPress backend connects to this Next.js 16 App Router frontend, including CPT schemas, form signing, private CV storage, caching, and operational rules.

---

## 1. Architecture Overview

```
┌─────────────────────────────────┐          ┌──────────────────────────────────┐
│      WordPress CMS (Backend)    │          │     Next.js 16 (Frontend)        │
│                                 │          │                                  │
│  • Core Posts (Blog)            │  REST    │  • src/lib/wordpress.ts          │
│  • Custom Post Types (CPTs)     ├─────────►│  • D3 Reliability Policy         │
│  • ACF / Growthic Core Plugin   │          │  • App Router (ISR + tags)       │
│  • Webhook Revalidation         │◄─────────┤  • Signed Form Proxy Routes      │
└─────────────────────────────────┘  POST    └──────────────────────────────────┘
```

### CMS Reliability Policy (D3)
- **Local unconfigured fallback**: When `WORDPRESS_API_URL` is unset outside production (`VERCEL_ENV !== "production"`), fetchers in `src/lib/wordpress.ts` use `src/lib/mockData.ts`.
- **Production fail-closed check**: When `VERCEL_ENV === "production"`, missing `WORDPRESS_API_URL` fails the build rather than publishing mock data.
- **Empty stays empty**: If a configured WordPress site returns `200 []` for blog posts or jobs, the frontend renders an explicit empty state.
- **Outage & retry handling**: Required WordPress reads apply request timeouts (`WP_FETCH_TIMEOUT_MS`, default `8000ms`), concurrency caps during production builds, and brief retries on network/timeout/`429`/`5xx` before throwing — preserving the last good ISR cache on transient outages. Only optional gallery endpoints (`career-gallery`, `team-culture-gallery`) tolerate HTTP `404` (`rest_no_route`) by falling back to built-in photos.

---

## 2. Environment Configuration

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Set the variables:

```env
# Your WordPress instance URL (no trailing slash)
WORDPRESS_API_URL=https://cms.thegrowthic.com
NEXT_PUBLIC_WORDPRESS_URL=https://cms.thegrowthic.com

# Secret key for on-demand revalidation webhooks and draft previews
WORDPRESS_PREVIEW_SECRET=replace-with-random-secret

# Server-only secret signing form POSTs (/api/contact and /api/career/apply -> WordPress)
# Generate a separate 32-128 char token matching [A-Za-z0-9_-]; keep out of client bundles.
WORDPRESS_SUBMISSION_SECRET=replace-with-separate-32-plus-char-secret
```

Remote CMS image hostnames are derived from environment configuration in `next.config.mjs`.

### Rollout Checklist (Plugin 1.7.2+ & Signed Submissions)

Follow these steps strictly in order when deploying signing and private CV storage:

1. **Back up** your WordPress database, `wp-content/uploads`, and current site configuration.
2. **Upload and activate** the updated plugin (`wordpress-setup/growthic-headless-core.zip`) in WordPress Admin. Keep **"Require signed submissions"** turned OFF during initial upload.
3. **Set `WORDPRESS_SUBMISSION_SECRET`** in your hosting environment (e.g., Vercel Environment Variables, server-only) to a 32–128 character `[A-Za-z0-9_-]` secret and deploy the Next.js site.
4. **Save the exact same secret in WordPress** under **Settings → Growthic Headless → Form Submission Signing Secret** (or generate one there and sync step 3 before proceeding).
5. **Verify live submissions end-to-end**: send a test contact inquiry (`/contact`) and a test career application (`/career/...`), confirming both arrive in WordPress/email and private CVs download cleanly inside HireZoot.
6. **Turn ON "Require signed submissions"** under **Settings → Growthic Headless** so direct unsigned POSTs to `/wp-json/growthic/v1/contact` and `/apply` are rejected.
7. **Migrate legacy public CVs only last**: open **Career Gallery → Private CV Storage** in WordPress Admin, review the remaining count, move existing CVs in batches of up to 20, and purge the Hostinger CDN / LiteSpeed cache afterward.

---

## 3. WordPress Content Schema & Endpoints

### A. Blog Posts (Core `post`)
- **Endpoint**: `/wp-json/wp/v2/posts?_embed&per_page=50&page=...`
- **Sanitization**: Rich HTML content is sanitized strictly on the server via `sanitizeRichHtml()` (`src/lib/sanitizeHtml.ts`), allowing standard formatting and HTTPS YouTube/Vimeo embeds while stripping unsafe tags/attributes. `"Uncategorized"` terms are omitted from public badges and category filters.

### B. Services Configuration & SEO (`growthic/v1/service-case-studies`)
- **Target URL**: `/services/[slug]` (powered by `src/lib/services/registry.ts` + `src/components/services/ServicePageTemplate.tsx`)
- **Canonical Slugs**: `authority-building`, `content-engine`, `demand-acceleration`, `digital-presence`, `employer-branding` (`digital-presence-2` permanently redirects to `digital-presence`; unknown slugs return HTTP 404).
- **Endpoint Usage**: Provides `seoTitle`, `seoDescription`, `seoImage`, `aeoSummary`, and optional `faqs` for `buildServiceRouteMetadata()` and `resolveServiceRouteData()`.

### C. Case Studies (`case-studies`)
- **REST Route**: `/wp-json/wp/v2/case-studies?_embed&per_page=100`
- **Where Fields Live in WP Admin**: All custom Case Study fields are in the **Meta Boxes** panel at the bottom of the Gutenberg editor inside two native meta boxes (no ACF Pro required):
  1. **Source Switch, Homepage Placement & Separate Featured Images** (`growthic_use_wp_full_source`, homepage toggle/order, Homepage `1264 × 680 px` card image, Our Work `1050 × 800 px` thumbnail).
  2. **Case Study Structured Content Editor (All Website Sections)** (9 tabs covering Hero, Legacy/Quote, Diagnosis, Strategic Pillars, Post Proof & Buckets, Results/Chart, Before/After & Flywheel, Social Proof, and SEO/`noindex`).
- **Duplicate ACF Box Handling**: Any PHP-registered or `acf-export.json`-imported ACF metaboxes for `case-studies` and `testimonials` are automatically hidden on the post edit screen only; stored ACF data and REST compatibility for legacy posts remain intact.
- **Bundled Draft Importer**: **Case Studies → Content Importer** creates the 7 curated Case Studies and 7 Testimonials as WordPress **Drafts** using bundled `seed-data.json` and 56 `seed-media` files. Re-running never overwrites edited entries and retries only previously failed image slots.
- **Full-WP Source Switch & Single Source of Truth**:
  - `use_wp_full_source` defaults to **OFF**: WordPress merges placement controls, image overrides (`homepage_image`, `our_work_image`, `hero_image`), `service_lines`, SEO metadata, and `seo_noindex` onto `realCaseStudiesData` (`src/lib/caseStudiesRealData.ts`), falling back to curated images when image fields are left empty. Legacy placeholder test IDs (`51`, `61`, `65`) are ignored.
  - When `use_wp_full_source` is **ON** and the entry is published, the frontend renders 100% of Case Study content from WordPress.
  - Once native data (`_growthic_cs_data`, exposed in REST as `has_native_data: true`) exists, native values win completely over legacy ACF (including intentionally blank fields, empty repeaters, unchecked `seo_noindex`, and removed images). Legacy entries without `_growthic_cs_data` (`has_native_data: false`) continue reading ACF values.
- **Removing / Replacing Images & `noindex`**:
  - Clicking **Remove** on `hero_image` or Testimonial `avatar` clears both the native field and WordPress Featured Image association without deleting files from the Media Library; removed images stay removed on the website (when Full WP Source is ON for Case Studies, or on Testimonials). Replacing an image updates both the field and Featured Image. WordPress's sidebar Featured Image panel is hidden on `case-studies` and `testimonials` edit screens (keeping CPT `thumbnail` support and REST output intact) so editors have a single image control; legacy entries without native data automatically prefill `hero_image` / `avatar` from their existing Featured Image.
  - Setting **Hide from Google Search (`seo_noindex`)** adds `noindex, nofollow` to the page's `<meta name="robots">` tag and excludes the entry from `sitemap.xml`, `/our-work`, Homepage featured cards, and `/llms.txt` in both source modes.

### D. Testimonials (`testimonials`)
- **REST Route**: `/wp-json/wp/v2/testimonials?_embed&per_page=50`
- **Native Editor**: Managed in WordPress Admin via **Meta Boxes → Client Testimonial Details** (`quote`, `author_name`, `author_role`, `company`, `avatar`), synced with the post's Featured Image on save. When native metadata (`has_native_data: true`) is present, a cleared `avatar` (`acf.avatar: null`) stays empty and does not fall back to a stale featured image.
- **Curated Bridge**: Merged with the 7 curated `testimonialsData` items (deduplicated by author name). Entries without an avatar render an initials badge rather than substituting another client's photo.

### E. Job Openings & Applications (`awsm_job_openings` & `growthic/v1/apply`)
- **Job List Route**: `/wp-json/wp/v2/awsm_job_openings?_embed&per_page=50`
- **Behavior**: Filters out expired listings using `expiry` (`validThrough`), omits `JobPosting` JSON-LD when description or location/remote metadata is missing, and proxies validated CVs (<= 3 MB `.pdf`/`.doc`/`.docx`) through `/api/career/apply`.

### F. Optional Hero Galleries & Contact
- `GET /wp-json/growthic/v1/career-gallery` ➔ Career Clothesline Hero (`404` logs a warning and uses built-in photos)
- `GET /wp-json/growthic/v1/team-culture-gallery` ➔ Team & Culture Hero Collage (`404` logs a warning and uses built-in photos)
- `POST /wp-json/growthic/v1/contact` ◄── Proxied through `/api/contact` with allowlisted fields, honeypot/timing checks, timeouts, and HMAC/header secret signing.

---

## 4. Draft Preview & On-Demand Revalidation

- **Draft Preview**: `GET /api/draft?secret=...&type=post|case-studies&slug=...` validates `WORDPRESS_PREVIEW_SECRET` and fetches `/wp-json/growthic/v1/preview` (`src/lib/wordpress.ts` redacts `secret` from all error logs/objects).
- **Webhook Revalidation**: `POST /api/revalidate` authenticates via `WORDPRESS_PREVIEW_SECRET` (header or query secret) and invalidates affected ISR tags/paths (`post`, `case-studies`, `testimonials`, `faqs`, `jobs`, `services`, `career-gallery`, `team-culture-gallery`).

---

## 5. Development Rules

1. **Always run Next.js with `--webpack`**: `npm run dev` and `npm run build` already include `--webpack`.
2. **Preserve Hero Scroll Choreography**: Keep `src/components/Hero.tsx` as a single `h-[155vh] sm:h-[170vh]` sticky runway with `headlineVisibility` at `0.18`.
3. **Never Bypass D3 or Token Rules**: Keep mock fallbacks gated to unconfigured non-production environments, keep HTML sanitization server-only, run tests against local HTTP stubs rather than live WordPress, and run `npx next typegen && npx tsc --noEmit && npm run lint && npm test && npm run build` before finishing changes.
