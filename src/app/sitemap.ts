import type { MetadataRoute } from 'next';
import { products } from '@/content/products';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'weekly', priority: 1 },
    { url: `${site.url}/koleksi`, changeFrequency: 'weekly', priority: 0.9 },
    ...products.map((p) => ({ url: `${site.url}/produk/${p.slug}`, priority: 0.7 })),
  ];
}
