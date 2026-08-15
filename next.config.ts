import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  basePath: isGitHubPages ? "/lure" : "",
  assetPrefix: isGitHubPages ? "/lure" : undefined,
  trailingSlash: true,
};

export default nextConfig;
