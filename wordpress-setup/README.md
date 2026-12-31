# 🚀 Growthic 1-Click Headless WordPress Setup Kit

This directory contains everything you need to connect your WordPress site to the Next.js frontend in under 2 minutes.

---

## 📦 What's Inside

| File | Purpose |
| :--- | :--- |
| **`growthic-headless-core.zip`** | Ready-to-upload WordPress plugin. Registers all 4 Custom Post Types (`services`, `case-studies`, `testimonials`, `faqs`), enables CORS for Next.js, and sets up On-Demand ISR cache clearing. |
| **`growthic-headless-core.php`** | Unpacked PHP source code if you prefer manual FTP or Must-Use (`mu-plugins`) deployment. |
| **`acf-export.json`** | 1-Click ACF Pro field definitions covering all bento deliverables, metrics, outcomes, workflow steps, and testimonials. |

---

## ⚡ 3-Step Setup Guide (Takes ~2 Minutes)

### Step 1: Install & Activate the Plugin
1. Open your WordPress Admin Dashboard (`/wp-admin`).
2. Go to **Plugins > Add New > Upload Plugin**.
3. Choose **`growthic-headless-core.zip`** and click **Install Now**, then click **Activate Plugin**.
4. *(You will see 4 new items in your WP admin sidebar: **Services**, **Case Studies**, **Testimonials**, and **FAQs**).*

---

### Step 2: Import Custom Fields (ACF Pro)
1. In your WordPress Admin, go to **Custom Fields** (or **ACF**) **> Tools**.
2. Under **Import Field Groups**, click **Choose File**.
3. Select **`acf-export.json`** from this directory and click **Import JSON File**.
4. *(Instantly creates all Bento deliverable repeaters, performance metrics, workflow steps, and client quote fields).*

---

### Step 3: Configure the Next.js Connection
1. In WordPress Admin, navigate to **Settings > Growthic Headless**.
2. Enter your Next.js frontend URL:
   - **Local Testing**: `http://localhost:3000`
   - **Production**: `https://growthic.com` (or your Vercel deployment URL)
3. Set your **Revalidation Secret Key** (generate a strong random secret, for example via `openssl rand -hex 32`).
4. Click **Save Headless Configuration**.

---

## 🔑 Next.js Environment Variables

In your Next.js project root, open or create `.env.local` and add:

```env
# Your WordPress REST API endpoint (no trailing slash)
WORDPRESS_API_URL=https://your-wordpress-domain.com/wp-json

# Secret key matching the one saved in Settings > Growthic Headless
WORDPRESS_PREVIEW_SECRET=replace-with-generated-32-byte-hex-secret
```

---

## 🔄 How On-Demand Cache Revalidation Works

1. Whenever a content creator or editor publishes or updates any post in WordPress:
   - WordPress automatically dispatches a non-blocking asynchronous webhook to:
     `POST /api/revalidate?secret=YOUR_SECRET&tag=services&path=/services`
   - Next.js purges its static cache in milliseconds and regenerates the page with fresh content.
2. The webhook is **completely non-blocking (`blocking => false`)**, so publishing posts in WordPress remains instantaneous for editors.
3. If WordPress is ever offline, unauthenticated, or undergoing maintenance, the Next.js app will **never crash**; it gracefully serves cached content or falls back to `src/lib/mockData.ts`.

---

## 🔍 Verification & Health Checks

### Check REST Endpoints
Once activated, you can verify your REST API in any browser:
- Services: `https://your-wp-domain.com/wp-json/wp/v2/services`
- Case Studies: `https://your-wp-domain.com/wp-json/wp/v2/case-studies`
- Testimonials: `https://your-wp-domain.com/wp-json/wp/v2/testimonials`
- FAQs: `https://your-wp-domain.com/wp-json/wp/v2/faqs`

### Test Revalidation Webhook
Run this curl command against your local or production Next.js instance:
```bash
curl "http://localhost:3000/api/revalidate"
# Response: {"status":"active","endpoint":"/api/revalidate","usage":"..."}
```
