import type { NextConfig } from 'next';
const pages = process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true';
const config: NextConfig = {
  devIndicators: false,
  ...(pages ? { output: 'export', basePath: '/happy-mama', trailingSlash: true, images: { unoptimized: true } } : {}),
};
export default config;
