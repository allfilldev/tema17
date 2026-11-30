import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Hanya WebP: encode AVIF terlalu berat untuk VPS dan membuat gambar lama muncul saat pertama dibuka.
    formats: ['image/webp'],
    // Simpan hasil olahan gambar 30 hari supaya tidak diproses ulang.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
