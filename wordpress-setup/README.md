# Growthic Headless WordPress Setup Kit (v1.7.2)

This directory contains the WordPress plugin (`growthic-headless-core.zip`) that powers the headless Growthic backend. No paid ACF Pro license or `acf-export.json` import is required for Case Studies or Testimonials — native WordPress editors, media pickers, repeaters, and a draft-only seed importer are built directly into the plugin.

---

## 📦 What's Inside

| File | Purpose |
| :--- | :--- |
| **`growthic-headless-core.zip`** | Ready-to-upload WordPress plugin (`v1.7.2`). Registers Custom Post Types (`services`, `case-studies`, `testimonials`, `faqs`, `inquiries`), native Case Study & Testimonial editors, Bundled Draft Content Importer (with 56 seed images), per-entry Full-WP source switch, HireZoot private CV storage, signed form endpoints, CORS, and Next.js ISR webhook revalidation. |
| **`growthic-headless-core/`** | Unpacked PHP source directory + bundled `assets/seed-data.json` & `assets/seed-media/`. |
| **`acf-export.json`** | Legacy ACF JSON export kept only for older Sites / Services / FAQs schemas. **Do not import for Case Studies or Testimonials.** |

---

## ⚡ Setup Guide

### Step 1: Install & Activate the Plugin
1. In WordPress Admin (`/wp-admin`), go to **Plugins → Add New → Upload Plugin**.
2. Upload **`growthic-headless-core.zip`** (`v1.7.2`), click **Install Now**, and **Activate Plugin**.
3. If ACF is also active on the site with previously imported groups for Case Studies or Testimonials, the plugin automatically hides those duplicate ACF boxes on the post edit screen while leaving stored ACF data and Custom Fields definitions intact.

---

### Step 2: Import the 7 Case Studies & 7 Testimonials (Draft-Only)
1. Go to **Case Studies → Content Importer**.
2. Click **Import Drafts & Bundled Media**.
3. The importer creates the **7 Case Studies** and **7 Testimonials** as **Drafts** with all `56` bundled images uploaded into the WordPress Media Library.
4. Re-running the importer is always safe: existing entries are skipped so manual edits are never overwritten, and only image slots that previously failed and remain empty are retried.

---

### Step 3: Edit Case Studies & Testimonials ("Meta Boxes" Panel)
- When editing a Case Study in the WordPress Block Editor (Gutenberg), scroll to the **Meta Boxes** panel at the bottom of the editor:
  1. **Source Switch, Homepage Placement & Separate Featured Images**
     - **Use WordPress as full source for this Case Study** (**OFF** by default):
       - **OFF**: WordPress only merges placement (`Show on Homepage`, `Homepage Order`), artwork overrides (`Homepage Featured Card Image`, `Our Work Page Thumbnail`, `hero_image`), `service_lines`, `seo_title` / `seo_description` / `seo_image`, and `Hide from Google Search (noindex)` onto the curated entry in code. Leaving image fields empty falls back to curated images in code.
       - **ON**: Once published, the website renders 100% of that Case Study's text, metrics, charts, and media directly from WordPress. Once native data (`_growthic_cs_data`) is saved, native values (including blank fields, unchecked `noindex`, or removed images) win over legacy ACF.
     - Clicking **Remove** on an image clears it on the post (and Featured Image) without deleting the file from the WordPress Media Library. The separate WordPress **Featured image** sidebar panel is hidden on Case Studies and Testimonials edit screens so `Detail Hero Cover Image` / `Author Avatar Photo` is the single image control (legacy entries prefill automatically from their existing Featured Image).
  2. **Case Study Structured Content Editor (All Website Sections)** — 9 labelled tabs (`Hero & Client`, `Legacy & Quote`, `Challenge & Objective`, `Strategic Pillars`, `Post Proof & Buckets`, `Results & Chart`, `Before/After & Flywheel`, `Media & Social Proof`, `SEO & Card`) with Media Library pickers and add/remove rows.
- When editing a Testimonial, scroll to **Meta Boxes → Client Testimonial Details** (`Quote`, `Author Name`, `Author Role`, `Company`, and `Author Avatar Photo`). Clearing `Author Avatar Photo` keeps it removed on the website (rendering the author's initials instead) without deleting the file from Media Library.

---

### Step 4: Configure the Next.js Connection & Signing
1. Navigate to **Settings → Growthic Headless**.
2. Set your Next.js **Frontend URL** (e.g. `https://thegrowthic.com`).
3. Configure **Revalidation / Preview Secret** (`WORDPRESS_PREVIEW_SECRET`) and **Form Submission Signing Secret** (`WORDPRESS_SUBMISSION_SECRET`). See the rollout order in `WORDPRESS_GUIDE.md` before turning on **Require signed submissions**.
4. Click **Save Headless Configuration**.

---

## 🔑 Next.js Environment Variables

In your Next.js project root (`.env.local` or Vercel Environment Variables):

```env
# Your WordPress origin URL (no trailing /wp-json)
WORDPRESS_API_URL=https://cms.thegrowthic.com
NEXT_PUBLIC_WORDPRESS_URL=https://cms.thegrowthic.com

# Secret key for on-demand ISR revalidation webhooks and draft previews
WORDPRESS_PREVIEW_SECRET=replace-with-random-secret

# Server-only secret signing /api/contact and /api/career/apply requests to WordPress
WORDPRESS_SUBMISSION_SECRET=replace-with-separate-32-plus-char-secret
```

---

## 🔍 REST Endpoints Overview
- Case Studies: `/wp-json/wp/v2/case-studies`
- Testimonials: `/wp-json/wp/v2/testimonials`
- Service Showcase & SEO Config: `/wp-json/growthic/v1/service-case-studies`
- Draft Preview: `GET /wp-json/growthic/v1/preview`
- On-Demand Revalidation: `POST /api/revalidate?secret=...`
