import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      {
        source: "/behandlungen/botox",
        destination: "/behandlungen/falten",
        permanent: true,
      },
      {
        source: "/botox-zuerich-seefeld",
        destination: "/behandlungen/falten",
        permanent: true,
      },
      {
        source: "/botox-zuerich-altstetten",
        destination: "/behandlungen/falten",
        permanent: true,
      },
      {
        source: "/portfolios/botox",
        destination: "/behandlungen/falten",
        permanent: true,
      },
      {
        source: "/portfolios/fett-weg-spritze",
        destination: "/behandlungen/lipolyse",
        permanent: true,
      },
      {
        source: "/portfolios/fett-weg-spritze/",
        destination: "/behandlungen/lipolyse",
        permanent: true,
      },
      {
        source: "/portfolios/mesotherapie",
        destination: "/behandlungen/mesotherapie",
        permanent: true,
      },
      {
        source: "/portfolios/mesotherapie/",
        destination: "/behandlungen/mesotherapie",
        permanent: true,
      },
      {
        source: "/portfolios/schwitzen",
        destination: "/behandlungen/hyperhidrosis",
        permanent: true,
      },
      {
        source: "/portfolios/schwitzen/",
        destination: "/behandlungen/hyperhidrosis",
        permanent: true,
      },
      {
        source: "/portfolio-categories/beine",
        destination: "/behandlungen",
        permanent: true,
      },
      {
        source: "/portfolio-categories/beine/",
        destination: "/behandlungen",
        permanent: true,
      },
      {
        source: "/portfolio-categories/:slug*",
        destination: "/behandlungen",
        permanent: true,
      },
      {
        source: "/online-terminvereinbarung",
        destination: "/kontakt",
        permanent: true,
      },
      {
        source: "/online-terminvereinbarung/",
        destination: "/kontakt",
        permanent: true,
      },
      {
        source: "/portfolios/:slug*",
        destination: "/behandlungen/:slug*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Content-Security-Policy", value: "default-src 'self' https://api.emailjs.com https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://analytics.google.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://*.analytics.google.com https://api.emailjs.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; frame-src https://maps.google.com https://www.google.com; frame-ancestors 'none';" },
        ],
      },
    ];
  },
};

export default nextConfig;
