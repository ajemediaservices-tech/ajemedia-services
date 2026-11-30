/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ekspor statis: hasil build ada di folder `out/`, bisa di-hosting di mana saja
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
