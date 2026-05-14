import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  output: 'export',
  // GitHub Pages base path (repo name). Change if you rename the repository.
  basePath: isGithubPages ? '/elias-voss' : '',
  assetPrefix: isGithubPages ? '/elias-voss/' : '',
  images: {
    unoptimized: true, // Required for static export + external images
  },
  trailingSlash: true,
};

export default nextConfig;
