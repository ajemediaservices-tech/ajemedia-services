/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ekspor statis: hasil build ada di folder `out/`, bisa di-hosting di mana saja
  output: 'export',
  images: { unoptimized: true },
  // /artikel/ -> out/artikel/index.html, konsisten dengan link di footer dan sitemap
  trailingSlash: true,
};

export default nextConfig;
