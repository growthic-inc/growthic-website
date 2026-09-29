# Growthic Web Live (Headless Next.js + WordPress)

Converted directly from the Framer design: [thetesting-grw.framer.website/d3](https://thetesting-grw.framer.website/d3).

Built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and a modular **Headless WordPress** data connector.

---

## 🚀 Quick Start

```bash
# 1. Navigate to the project
cd /Users/yuganshchokra/.gemini/antigravity/scratch/growthic-web-live

# 2. Run the development server
npm run dev

# 3. Or build and serve production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the live website in your browser.

---

## 📁 Architecture & Routes

| Route | File Location | Description |
| :--- | :--- | :--- |
| **/** | `src/app/page.tsx` | **Home**: Hero, Stats, Brand Pillars, Why Choose Us, Services Preview, Case Studies (Archin, Vntnr, Init), Testimonials, FAQ Accordion, CTA. |
| **/about** | `src/app/about/page.tsx` | **About Us**: Mission, Story, Key Metrics (250+ systems, 100M+ views), Leadership team. |
| **/culture** | `src/app/culture/page.tsx` | **Culture & Values**: Craft over Speed, Radical Candor, Async Operating System. |
| **/services** | `src/app/services/page.tsx` | **Services Overview**: Turnkey capabilities and deliverables. |
| **/services/[slug]** | `src/app/services/[slug]/page.tsx` | **Service Deep-Dive**: Dedicated pages for Brand & Strategy, Content & Design, Personal Branding, Social Growth. |
| **/blogs** | `src/app/blogs/page.tsx` | **Blog Archive**: Featured article + tactical growth field notes. |
| **/blogs/[slug]** | `src/app/blogs/[slug]/page.tsx` | **Single Article**: Reading experience with author metadata and CTAs. |
| **/contact** | `src/app/contact/page.tsx` | **Contact**: Working interactive application form, budget selectors, and studio locations. |

---

## 🔌 Headless WordPress Integration

This codebase includes an active adapter at `src/lib/wordpress.ts`.

- By default, it uses high-fidelity mock data matching your Framer design.
- When you are ready to connect your live WordPress backend, simply edit `.env.local`:

```env
WORDPRESS_API_URL=https://your-wordpress-domain.com
NEXT_PUBLIC_WORDPRESS_URL=https://your-wordpress-domain.com
```

The fetcher automatically switches to querying `/wp-json/wp/v2/posts` (or WPGraphQL) with fallback protection so your site will never crash if the CMS is unreachable.

---

## 🎨 Design Tokens & Assets

- **Colors**: Deep dark luxury theme (`#040409` background, `#070810` section alternates, `#2e5ef0` electric blue, `#bae64b` neon lime highlight).
- **Typography**: Responsive scale matching the Framer layout.
- **Micro-Interactions**: Framer Motion entrance animations, spring physics, and hover scale transitions.
