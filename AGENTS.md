<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Growthic Web Live — Agent Operating Instructions

Welcome to the **Growthic Web Live** repository. This is a Next.js (App Router) + Tailwind CSS + Framer Motion production website designed to connect to a Headless WordPress backend.

---

## 🛠 Critical Execution Rules

1. **Always use Webpack flag with Next.js**:
   - Run dev: `npm run dev` (configured to run `next dev --webpack`)
   - Build: `npm run build` (configured to run `next build --webpack`)
   - Do NOT run bare `next dev` without `--webpack` because native Turbopack in this version has module resolution issues with certain CSS/motion dependencies.

2. **Hydration Warning Suppression**:
   - `src/app/layout.tsx` has `suppressHydrationWarning` on `<body>` to prevent browser extension injections (e.g. Grammarly) from throwing console errors. Keep this attribute intact.

3. **Hero & Scrollytelling Architecture (DO NOT BREAK)**:
   - File: `src/components/Hero.tsx`
   - The hero uses a **single continuous viewport** inside a `h-[155vh] sm:h-[170vh]` runway (`sticky top-0 h-screen`).
   - DO NOT split the Hero into two separate HTML sections (it causes a horizontal color seam).
   - Headline scrolls up and switches `visibility: hidden` (`headlineVisibility`) at scroll progress `0.18`.
   - The 3D portfolio ring starts lower at scroll 0, centers up, and smoothly revolves 360 degrees as the user scrolls into the client metrics section (`GrowthShowcaseSection.tsx`).

4. **Shared Primitives & Design Tokens (D1 / D2)**:
   - Use semantic CSS tokens in `src/app/globals.css` & `tailwind.config.ts` (`brand` `#2E5EF0` for UI controls/links/icons, `hero-accent` `#2200FF` for italic serif accents and service titles, `brand-navy` `#091535`).
   - Inner page H1s and `SectionHeading` titles use Geist 500; only the Home hero H1 uses bold (700).
   - Shared components: `PageHero`, `SectionHeading`, `Button`, `Eyebrow`, `Marquee`, and `ServicePageTemplate` (with service metadata/content sourced from `src/lib/services/registry.ts`).
   - ESLint (`npm run lint`) enforces `growthic/no-raw-hex` and `growthic/no-arbitrary-px-text` across `src/components/` and `src/app/`. Keep any exceptions line-scoped (`eslint-disable-next-line`) for documented artwork/masks/shaders only.

---

## 🔌 Headless WordPress Architecture

- **Fetcher file**: `src/lib/wordpress.ts`
- **Type definitions**: `src/lib/types.ts`
- **Fallback data**: `src/lib/mockData.ts`
- **Full Guide**: See `WORDPRESS_GUIDE.md` for CPT schema, ACF definitions, and API mapping.

### Key WordPress Development Invariant (D3 Policy):
- **Mock data only when unconfigured locally**: Fall back to `mockData.ts` only when `WORDPRESS_API_URL` / `NEXT_PUBLIC_WORDPRESS_URL` is not configured locally (`VERCEL_ENV !== "production"`).
- **Production env guard**: In Vercel production deployments (`VERCEL_ENV=production`), fail the build if `WORDPRESS_API_URL` is missing rather than publishing mock content.
- **Empty stays empty**: If WordPress returns `200 []`, render an explicit empty state instead of substituting sample items.
- **Errors fail loud / preserve last good ISR**: Required WordPress endpoints timeout cleanly, retry briefly on network/timeout/`429`/`5xx`, and throw on failure so initial builds fail rather than shipping mock data and ISR keeps serving the last good cached page. Only optional gallery endpoints (`career-gallery`, `team-culture-gallery`) tolerate HTTP `404` (`rest_no_route`) by falling back to built-in photos.

### Content Mapping:
- **Blog Posts**: `/wp-json/wp/v2/posts?_embed` ➔ `src/app/blogs/page.tsx` & `src/app/blogs/[slug]/page.tsx`
- **Services Overview & Deep-Dives**: `src/lib/services/registry.ts` + `src/components/services/ServicePageTemplate.tsx` ➔ `src/app/services/page.tsx` & `src/app/services/[slug]/page.tsx` (enriched with `/wp-json/growthic/v1/service-case-studies` SEO/AEO/FAQ config)
- **Case Studies**: `/wp-json/wp/v2/case-studies?_embed` merged with curated `src/lib/caseStudiesRealData.ts` (ignoring legacy test IDs `51`, `61`, `65`) ➔ `src/components/CaseStudies.tsx`, `src/app/our-work/page.tsx`, & `src/app/our-work/[slug]/page.tsx`
- **Testimonials**: `/wp-json/wp/v2/testimonials?_embed` merged with curated `testimonialsData` (deduplicated by author) ➔ `src/components/Testimonials.tsx`
- **Job Openings & Applications**: `/wp-json/wp/v2/awsm_job_openings?_embed` & `/wp-json/growthic/v1/apply` ➔ `src/app/career/page.tsx` & `src/app/career/[slug]/page.tsx`
- **Career / Culture Galleries (Optional)**: `/wp-json/growthic/v1/career-gallery` & `/wp-json/growthic/v1/team-culture-gallery` ➔ Hero carousels/collages (404 falls back to built-in photos)
- **Contact Inquiries**: `/wp-json/growthic/v1/contact` via `src/app/api/contact/route.ts`

### Verification Commands:
- Typecheck: `npx next typegen && npx tsc --noEmit`
- Lint: `npm run lint`
- Tests (stubbed, zero live WP dependency): `npm test`
- Production build: `npm run build`
