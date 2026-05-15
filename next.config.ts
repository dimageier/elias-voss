import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  output: 'export',
  // GitHub Pages base path = repository name.
  // Current repo: "elias-voss" → path "/elias-voss".
  // If you rename the repo to "dimitri-geier", also update basePath + assetPrefix here.
  basePath: isGithubPages ? '/elias-voss' : '',
  assetPrefix: isGithubPages ? '/elias-voss/' : '',
  images: {
    unoptimized: true, // Required for static export + external images (picsum, etc.)
  },
  trailingSlash: true,
};

export default nextConfig;
