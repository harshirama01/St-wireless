/** @type {import('next').NextConfig} */
const preview = process.env.STATIC_PREVIEW === '1';

export default {
  // STATIC_PREVIEW=1 writes a plain HTML copy of the site to /out.
  // A normal build (Vercel, or `npm start` on a server) leaves this off.
  ...(preview ? { output: 'export', assetPrefix: './' } : {}),
  images: { unoptimized: preview, formats: ['image/avif', 'image/webp'] },
};
