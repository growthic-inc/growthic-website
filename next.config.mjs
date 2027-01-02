/** @type {import('next').NextConfig} */
const rawWpUrl = (
  process.env.WORDPRESS_API_URL ||
  process.env.NEXT_PUBLIC_WORDPRESS_URL ||
  ""
).trim();

if (process.env.VERCEL_ENV === "production" && !rawWpUrl) {
  throw new Error(
    "WORDPRESS_API_URL is required when VERCEL_ENV=production. Refusing to build with mock content."
  );
}

let wpOrigin = "";
let wpHostname = "";
let wpProtocol = "https";
try {
  if (rawWpUrl) {
    const parsedWp = new URL(rawWpUrl);
    wpOrigin = parsedWp.origin;
    wpHostname = parsedWp.hostname;
    wpProtocol = parsedWp.protocol === "http:" ? "http" : "https";
  }
} catch {
  wpOrigin = "";
  wpHostname = "";
}

const isDev = process.env.NODE_ENV === "development";
const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https: https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com",
  "media-src 'self' blob: https:",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://vimeo.com",
  `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com${wpOrigin ? ` ${wpOrigin}` : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: cspDirectives,
          },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256, 384],
    ...((wpHostname === "127.0.0.1" || wpHostname === "localhost")
      ? { dangerouslyAllowLocalIP: true }
      : {}),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "thegrowthic.com",
      },
      ...(wpHostname
        ? [
            {
              protocol: wpProtocol,
              hostname: wpHostname,
            },
          ]
        : []),
    ],
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/culture",
        destination: "/team-and-culture",
        permanent: true,
      },
      {
        source: "/case-study",
        destination: "/our-work",
        permanent: true,
      },
      {
        source: "/case-studies",
        destination: "/our-work",
        permanent: true,
      },
      {
        source: "/case-studies/:slug",
        destination: "/our-work/:slug",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/our-work",
        permanent: true,
      },
      {
        source: "/services/digital-presence-2",
        destination: "/services/digital-presence",
        permanent: true,
      },
      {
        source: "/services/brand-strategy",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/content-design",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/personal-branding",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/social-organic-growth",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services-main-page-4",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services-main-page/digital-presence-2",
        destination: "/services/digital-presence",
        permanent: true,
      },
      {
        source:
          "/services-main-page/:slug(authority-building|content-engine|demand-acceleration|digital-presence|employer-branding)",
        destination: "/services/:slug",
        permanent: true,
      },
      {
        source: "/services-main-page/:path*",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
