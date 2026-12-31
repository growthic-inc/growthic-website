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
   - Headline scrolls up and cleanly switches to `display: "none"` at scroll progress `0.18`.
   - The 3D portfolio ring starts lower at scroll 0, centers up, and smoothly revolves 360 degrees as the user scrolls into the client metrics section (`GrowthShowcaseSection.tsx`).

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
- **Services**: `/wp-json/wp/v2/services` ➔ `src/app/services/page.tsx` & `src/components/ServicesSection.tsx`
- **Case Studies**: `/wp-json/wp/v2/case-studies` ➔ `src/components/CaseStudies.tsx`
- **Testimonials**: `/wp-json/wp/v2/testimonials` ➔ `src/components/Testimonials.tsx`
- **FAQs**: `/wp-json/wp/v2/faqs` ➔ `src/components/FaqAccordion.tsx`
