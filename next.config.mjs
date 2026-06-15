// Static export configured for GitHub Pages.
// In CI the deploy workflow sets NEXT_PUBLIC_BASE_PATH to "/<repo-name>"
// so that asset URLs resolve under https://<user>.github.io/<repo-name>/.
// For a user/organization page (https://<user>.github.io) leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // emit a fully static site into ./out
  trailingSlash: true, // GitHub Pages serves /path/ -> /path/index.html
  // Fonts are loaded via <link> in layout.tsx (browser fetches at runtime) —
  // keeps the build self-contained and offline-friendly.
  images: { unoptimized: true }, // no Image Optimization server in a static export
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
