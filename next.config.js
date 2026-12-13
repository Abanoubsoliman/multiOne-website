/** @type {import('next').NextConfig} */
// Static export: the whole site is HTML/CSS/JS in ./out and can be hosted anywhere.
//
// basePath is only needed when the site is served from a sub-path, which is how a
// GitHub Pages project site works (user.github.io/<repo>). Set NEXT_PUBLIC_BASE_PATH
// to override; on GitHub Actions the sub-path is derived from the repository name, so
// a Pages deploy needs no extra settings.
const repoName = (process.env.GITHUB_REPOSITORY || '').split('/')[1] || '';
const actionsBasePath =
  process.env.GITHUB_ACTIONS === 'true' && repoName ? `/${repoName}` : '';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || actionsBasePath;

// Same value for public asset paths in client code (NEXT_PUBLIC_* is inlined at build).
process.env.NEXT_PUBLIC_BASE_PATH = basePath;

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
};

module.exports = nextConfig;
