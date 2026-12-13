/** @type {import('next').NextConfig} */
// Static export: the whole site is HTML/CSS/JS in ./out and can be hosted anywhere.
// Set NEXT_PUBLIC_BASE_PATH only when the site is served from a sub-path
// (for example a GitHub Pages project site at /multiOne-website).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
};

module.exports = nextConfig;
