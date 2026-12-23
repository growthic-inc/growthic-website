/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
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
        hostname: "*.hostingersite.com",
      },
      {
        protocol: "https",
        hostname: "thegrowthic.com",
      },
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
