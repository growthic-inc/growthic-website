# Growthic Web Live (Headless Next.js + WordPress)

Converted directly from the Framer design: [thetesting-grw.framer.website/d3](https://thetesting-grw.framer.website/d3).

Built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and a fault-tolerant **Headless WordPress** data connector.

---

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone https://github.com/growthic-inc/growthic-website.git
cd growthic-website

# 2. Install dependencies
npm install

# 3. Run the development server (runs with --webpack)
npm run dev

# 4. Or build and serve production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the live website in your browser.

> **Note**: Always use `npm run dev` or `npm run build` as they are pre-configured to use the `--webpack` compiler flag.

---

## 📁 Architecture & Routes

| Route | File Location | Description |
| :--- | :--- | :--- |
| **/** | `src/app/page.tsx` | **Home**: Hero with 3D Ring, Stats, Brand Pillars, Why Choose Us, Services Preview, Case Studies (Archin, Vntnr, Init), Testimonials, FAQ Accordion, CTA. |
| **/about** | `src/app/about/page.tsx` | **About Us**: Mission, Story, Key Metrics (250+ systems, 100M+ views), Leadership team. |
| **/culture** | `src/app/culture/page.tsx` | **Culture & Values**: Craft over Speed, Radical Candor, Async Operating System. |
| **/services** | `src/app/services/page.tsx` | **Services Overview**: Turnkey capabilities and deliverables. |
| **/services/[slug]** | `src/app/services/[slug]/page.tsx` | **Service Deep-Dive**: Dedicated pages for Brand & Strategy, Content & Design, Personal Branding, Social Growth. |
| **/blogs** | `src/app/blogs/page.tsx` | **Blog Archive**: Featured article + tactical growth field notes. |
| **/blogs/[slug]** | `src/app/blogs/[slug]/page.tsx` | **Single Article**: Reading experience with author metadata and CTAs. |
| **/contact** | `src/app/contact/page.tsx` | **Contact**: Working interactive application form, budget selectors, and studio locations. |

---

## 🔌 Headless WordPress Integration

For full technical specifications, Custom Post Type (CPT) schemas, and ACF field mappings, see [WORDPRESS_GUIDE.md](./WORDPRESS_GUIDE.md).

- **Data Connector**: `src/lib/wordpress.ts`
- **TypeScript Schemas**: `src/lib/types.ts`
- **Fallback Mock Data**: `src/lib/mockData.ts`

When you are ready to connect your live WordPress backend, copy `.env.local.example` to `.env.local`:

```env
WORDPRESS_API_URL=https://your-wordpress-domain.com
NEXT_PUBLIC_WORDPRESS_URL=https://your-wordpress-domain.com
WORDPRESS_PREVIEW_SECRET=your-secret-token
```

The fetcher automatically switches to querying WordPress with fallback protection so your site will never crash if the CMS is unreachable.

---

## 🎨 Design Tokens & Components

- **Colors**: Deep dark luxury theme (`#040409` background, `#070810` section alternates, `#2e5ef0` electric blue, `#bae64b` neon lime highlight).
- **Typography**: Responsive scale matching the original Framer design.
- **Hero & 3D Ring**: `src/components/Hero.tsx` runs a single-canvas `h-[240vh]` sticky viewport featuring a 3D revolving portfolio ring and smooth scrollytelling transition.
- **Client Showcase**: `src/components/GrowthShowcaseSection.tsx` features large client logos and semantic scrub counter statistics.
