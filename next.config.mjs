import { previewHeaders } from '@draft42/convergence-kit/server';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // the editor's preview route: noindex, and only the editor may frame it
  async headers() { return previewHeaders(); },
};
export default nextConfig;
