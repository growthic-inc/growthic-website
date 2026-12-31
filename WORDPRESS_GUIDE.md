# Headless WordPress Integration Guide — Growthic

This guide outlines how to connect a WordPress CMS backend to this Next.js App Router frontend for developers working on the repository or using **Antigravity**.

---

## 1. Architecture Overview

```
┌─────────────────────────────────┐          ┌──────────────────────────────────┐
│      WordPress CMS (Backend)    │          │     Next.js 16 (Frontend)        │
│                                 │          │                                  │
│  • Core Posts (Blog)            │  REST /  │  • src/lib/wordpress.ts          │
│  • Custom Post Types (CPTs)     │ GraphQL  │  • Fallback to src/lib/mockData  │
│  • ACF Pro (Custom Fields)      ├─────────►│  • App Router (ISR with tags)   │
│  • Webhook Revalidation         │          │  • React 19 + Framer Motion      │
└─────────────────────────────────┘          └──────────────────────────────────┘
```

The frontend is designed to be **fault-tolerant**:
- When `WORDPRESS_API_URL` is set, functions in `src/lib/wordpress.ts` query the WordPress API.
- If WordPress is offline, unreachable, or returns an error, the frontend automatically falls back to `src/lib/mockData.ts` to prevent broken builds or 500 errors.

---

## 2. Environment Configuration

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Set the variables:

```env
# Your WordPress instance URL (no trailing slash)
WORDPRESS_API_URL=https://cms.growthic.com
NEXT_PUBLIC_WORDPRESS_URL=https://cms.growthic.com

# Secret key for on-demand revalidation webhooks and draft previews
WORDPRESS_PREVIEW_SECRET=replace-with-random-secret

# Server-only secret signing form POSTs (/api/contact and /api/career/apply -> WordPress)
# Generate a separate 32-128 char token matching [A-Za-z0-9_-]; keep out of client bundles.
WORDPRESS_SUBMISSION_SECRET=replace-with-separate-32-plus-char-secret
```

If hosting WordPress images on custom domains, add their hostnames to `images.remotePatterns` in `next.config.mjs`.

### Rollout Checklist (Plugin 1.6.2+ & Signed Submissions)

Follow these steps strictly in order when deploying signing and private CV storage:

1. **Back up** your WordPress database, `wp-content/uploads`, and current site configuration.
2. **Upload and activate** the updated plugin (`wordpress-setup/growthic-headless-core.zip`) in WordPress Admin. Keep **"Require signed submissions"** turned OFF during initial upload.
3. **Set `WORDPRESS_SUBMISSION_SECRET`** in your hosting environment (e.g., Vercel Environment Variables, server-only) to a 32–128 character `[A-Za-z0-9_-]` secret and deploy the Next.js site.
4. **Save the exact same secret in WordPress** under **Settings → Growthic Headless → Form Submission Signing Secret** (or generate one there and sync step 3 before proceeding).
5. **Verify live submissions end-to-end**: send a test contact inquiry (`/contact`) and a test career application (`/career/...`), confirming both arrive in WordPress/email and private CVs download cleanly inside HireZoot.
6. **Turn ON "Require signed submissions"** under **Settings → Growthic Headless** so direct unsigned POSTs to `/wp-json/growthic/v1/contact` and `/apply` are rejected.
7. **Migrate legacy public CVs only last**: open **Career Gallery → Private CV Storage** in WordPress Admin, review the remaining count, move existing CVs in batches of up to 20, and purge the Hostinger CDN / LiteSpeed cache afterward.

---

## 3. WordPress Content Schema & CPTs

To power the website content from WordPress, register the following Custom Post Types and ACF fields:

### A. Blog Posts (Core `post`)
- **Endpoint**: `/wp-json/wp/v2/posts?_embed`
- **Fields used**:
  - `title.rendered` ➔ `title`
  - `slug` ➔ `slug`
  - `excerpt.rendered` ➔ `excerpt`
  - `content.rendered` ➔ `content`
  - `_embedded['wp:featuredmedia'][0].source_url` ➔ `coverImage`
  - `_embedded['author'][0].name` ➔ `author`
  - `date` ➔ `date`
  - ACF / Taxonomy: `read_time` (e.g. "5 min read"), `category`

---

### B. Services (`cpt_service` or Custom Post Type `services`)
- **Target URL**: `/services` and `/services/[slug]`
- **REST Route**: `/wp-json/wp/v2/services`
- **TypeScript Interface** (`src/lib/types.ts`):
  ```typescript
  export interface ServiceItem {
    id: string;
    number: string;        // e.g. "01", "02"
    title: string;         // e.g. "Brand Strategy"
    slug: string;          // e.g. "brand-strategy"
    tagline: string;       // e.g. "Positioning that commands market presence"
    description: string;   // Full overview
    iconName: string;      // Lucide icon name, e.g. "Compass", "Palette", "TrendingUp"
    features?: string[];   // Bullet points / deliverables list
  }
  ```
- **Recommended ACF Field Group** (`services_meta`):
  - `service_number` (Text): e.g. `01`
  - `tagline` (Text)
  - `icon_name` (Text): Lucide icon identifier
  - `features` (Repeater or Textarea with 1 item per line)

---

### C. Case Studies (`cpt_case_study` or `case-studies`)
- **Target Component**: `src/components/CaseStudies.tsx`
- **REST Route**: `/wp-json/wp/v2/case-studies?_embed`
- **TypeScript Interface** (`src/lib/types.ts`):
  ```typescript
  export interface CaseStudyItem {
    id: string;
    title: string;       // e.g. "Archin Studio"
    subtitle: string;    // e.g. "Repositioning a Tier-1 Architecture Firm"
    category: string;    // e.g. "Brand & Performance"
    image: string;       // Featured image URL
    metrics: string;     // e.g. "+310% Inbound Leads"
    link?: string;       // Optional project link
  }
  ```
- **Recommended ACF Field Group** (`case_study_meta`):
  - `subtitle` (Text)
  - `category` (Text or Custom Taxonomy)
  - `metrics` (Text, e.g. `+240% MRR Growth`)
  - `link` (URL)

---

### D. Testimonials (`cpt_testimonial` or `testimonials`)
- **Target Component**: `src/components/Testimonials.tsx`
- **REST Route**: `/wp-json/wp/v2/testimonials?_embed`
- **TypeScript Interface** (`src/lib/types.ts`):
  ```typescript
  export interface TestimonialItem {
    id: string;
    quote: string;
    author: string;
    role: string;
    company?: string;
    avatar?: string;
  }
  ```
- **Recommended ACF Field Group** (`testimonial_meta`):
  - `quote` (Textarea)
  - `author_role` (Text, e.g. "Founder & CEO")
  - `company` (Text, e.g. "Aurev")
  - `avatar` (Image)

---

### E. FAQs (`cpt_faq` or `faqs`)
- **Target Component**: `src/components/FaqAccordion.tsx`
- **REST Route**: `/wp-json/wp/v2/faqs`
- **TypeScript Interface** (`src/lib/types.ts`):
  ```typescript
  export interface FaqItem {
    question: string;
    answer: string;
  }
  ```
- **Fields**:
  - `title.rendered` ➔ `question`
  - `content.rendered` ➔ `answer` (or ACF `answer` field)

---

## 4. Connecting `src/lib/wordpress.ts`

The fetcher functions are located in `src/lib/wordpress.ts`:

- `getBlogPosts()` — Fully implemented with REST `_embed` and fallback.
- `getBlogPostBySlug(slug)` — Implemented.
- `getServices()` — Ready for endpoint hookup (`${WP_API_URL}/wp-json/wp/v2/services?_embed`).
- `getCaseStudies()` — Ready for endpoint hookup (`${WP_API_URL}/wp-json/wp/v2/case-studies?_embed`).
- `getTestimonials()` — Ready for endpoint hookup (`${WP_API_URL}/wp-json/wp/v2/testimonials?_embed`).
- `getFaqs()` — Ready for endpoint hookup (`${WP_API_URL}/wp-json/wp/v2/faqs`).

### Pattern to Implement Custom Post Type Fetchers:
```typescript
export async function getCaseStudies(): Promise<CaseStudyItem[]> {
  if (!WP_API_URL) return caseStudiesData;

  try {
    const res = await fetch(`${WP_API_URL}/wp-json/wp/v2/case-studies?_embed`, {
      next: { revalidate: 60, tags: ["case-studies"] },
    });
    if (!res.ok) throw new Error("Failed to fetch case studies");
    const data = await res.json();
    return data.map((item: any) => ({
      id: String(item.id),
      title: item.title?.rendered || "",
      subtitle: item.acf?.subtitle || "",
      category: item.acf?.category || "Growth",
      image: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "/placeholder.jpg",
      metrics: item.acf?.metrics || "",
      link: item.acf?.link || "",
    }));
  } catch (err) {
    console.warn("WordPress fetch failed, using fallback:", err);
    return caseStudiesData;
  }
}
```

---

## 5. Instant Cache Invalidation (On-Demand ISR)

To purge and revalidate Next.js cache immediately when WordPress editors publish or update posts, create a route handler at `src/app/api/revalidate/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (secret !== process.env.WORDPRESS_PREVIEW_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const tag = req.nextUrl.searchParams.get("tag");
  const path = req.nextUrl.searchParams.get("path");

  if (tag) revalidateTag(tag);
  if (path) revalidatePath(path);

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
```

In WordPress, you can trigger this webhook via the free **WP Webhooks** plugin on `post_updated` / `post_created`.

---

## 6. Development Rules for Antigravity Agents

When working on this codebase in Antigravity:
1. **Always run Next.js with `--webpack`**:
   - `npm run dev` (runs `next dev --webpack`)
   - `npm run build` (runs `next build --webpack`)
2. **Preserve Scrollytelling & 3D Ring**:
   - Do not alter `src/components/Hero.tsx` sticky Runway structure (`h-[240vh]` runway with `sticky top-0 h-screen`).
   - Do not remove the `useTransform` / `display: "none"` scroll boundary at `0.18`.
3. **Always preserve fallback data**:
   - Any new WordPress API fetch function in `src/lib/wordpress.ts` must catch errors and return the corresponding data array from `src/lib/mockData.ts`.
