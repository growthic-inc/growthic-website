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
        source: "/case-study",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/services-main-page-4",
        destination: "/services",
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
