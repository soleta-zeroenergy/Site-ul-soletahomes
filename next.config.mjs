/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Vercel's image optimizer returned 402 (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED),
    // which blanked every next/image on the live site. Source images are already
    // WebP, served from Cloudflare (img.soletahomes.com) at right-sized dimensions,
    // so serve them directly instead of through /_next/image.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "img.soletahomes.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Projects renamed 2026-12-04: keep the old addresses working.
      {
        source:      "/built-projects/private-residences/house-bezmalinovic",
        destination: "/built-projects/private-residences/soleta-bravelle-croatia",
        permanent:   true,
      },
      {
        source:      "/built-projects/private-residences/soleta-aquarius",
        destination: "/built-projects/private-residences/soleta-bravelle",
        permanent:   true,
      },
      {
        source:      "/built-projects/private-residences/soleta-aurora",
        destination: "/built-projects/private-residences/soleta-valeria",
        permanent:   true,
      },
      {
        source:      "/built-projects/private-residences/soleta-aquarius-michael",
        destination: "/built-projects/private-residences/soleta-bravelle-michael",
        permanent:   true,
      },
      {
        source:      "/built-projects/holiday-homes/house-soleta-fly",
        destination: "/built-projects/holiday-homes/soleta-verena",
        permanent:   true,
      },
      // www -> apex. Vercel serves both hosts with 200 and has no domain
      // redirect configured, so the canonical host is enforced here.
      {
        source:      "/:path*",
        has:         [{ type: "host", value: "www.soletahomes.com" }],
        destination: "https://soletahomes.com/:path*",
        permanent:   true,
      },
      // /catalog has no PDF or delivery route yet, and its form only
      // pretended to send. Every brochure CTA lands on /contact until
      // /api/catalog exists. Temporary on purpose: drop it when the
      // catalog ships.
      {
        source:      "/catalog",
        destination: "/contact",
        permanent:   false,
      },
      // Old flat /built-projects/[slug] routes -> new canonical nested routes.
      // These three slugs existed before the routing restructure.
      {
        source:      "/built-projects/haus-tegernsee",
        destination: "/built-projects/private-residences/haus-tegernsee",
        permanent:   true,
      },
      // villa-falaise and worthersee-lodge: no project with a matching slug
      // or title exists anywhere in lib/content/built-projects.ts (checked
      // against all 9 current entries by slug and title). The original
      // content behind these two legacy URLs is gone, not renamed, so there
      // is no specific project page to point to. Redirecting to the
      // built-projects hub — the closest still-relevant destination for
      // anyone following an old bookmark/backlink to a "built project" URL
      // — instead of letting them 404 outright. See OWNER note: if the real
      // destination project is identified, point these at its actual slug
      // instead.
      {
        source:      "/built-projects/villa-falaise",
        destination: "/built-projects",
        permanent:   true,
      },
      {
        source:      "/built-projects/worthersee-lodge",
        destination: "/built-projects",
        permanent:   true,
      },
      // Legacy collection paths removed from public navigation.
      // Redirect to the closest active public collection path.
      {
        source:      "/collection/custom-architecture",
        destination: "/collection/signature",
        permanent:   true,
      },
      {
        source:      "/collection/large-family",
        destination: "/collection",
        permanent:   true,
      },
    ];
  },
};

export default nextConfig;

