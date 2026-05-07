/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // GitHub Pages: app lives at sesshaft.github.io/badi
  basePath: '/badi',
  trailingSlash: true,
  images: {
    unoptimized: true, // required for static export
  },
};

module.exports = nextConfig;
