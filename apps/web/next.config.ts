import type { NextConfig } from 'next';
const basePath = process.env.EAT_BASE_PATH || '';
if (basePath && !/^\/[a-zA-Z0-9_-]+$/.test(basePath)) throw new Error('Invalid EAT_BASE_PATH');
const config: NextConfig = {
  output: 'export', trailingSlash: true, basePath,
  images: { unoptimized: true },
  transpilePackages: ['@eat/content-sdk','@eat/scenario-engine','@eat/game-engine'],
  env: { NEXT_PUBLIC_EAT_BASE_PATH: basePath },
};
export default config;
