const LEAK_FINDER_ORIGIN = (
  process.env.LEAK_FINDER_ORIGIN ||
  'https://ai-call-landing.vercel.app'
).replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/li',
        destination: '/leads?niche=software&utm_source=linkedin&utm_medium=post&utm_campaign=leakfinder',
        permanent: false,
      },
      {
        source: '/th',
        destination: '/leads?niche=software&utm_source=threads&utm_medium=post&utm_campaign=leakfinder',
        permanent: false,
      },
      {
        source: '/x',
        destination: '/leads?niche=software&utm_source=x&utm_medium=post&utm_campaign=leakfinder',
        permanent: false,
      },
      {
        source: '/ig',
        destination: '/leads?niche=software&utm_source=instagram&utm_medium=dm&utm_campaign=leakfinder',
        permanent: false,
      },
      {
        source: '/bio',
        destination: '/leads?niche=software&utm_source=instagram&utm_medium=bio&utm_campaign=leakfinder',
        permanent: false,
      },
      {
        source: '/web',
        destination: '/leads?utm_source=website&utm_medium=referral&utm_campaign=leakfinder',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/leads',
        destination: `${LEAK_FINDER_ORIGIN}/leads`,
      },
      {
        source: '/leads/:path*',
        destination: `${LEAK_FINDER_ORIGIN}/leads/:path*`,
      },
    ];
  },
};

export default nextConfig;
