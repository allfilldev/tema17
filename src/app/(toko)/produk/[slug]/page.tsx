import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { noteImages, ratingBars, reviewsFor } from '@/content/catalog';
import { getProduct, minPrice, perfumes, pick, products } from '@/content/products';
import { site } from '@/content/site';
import { ProductView } from '@/sections/ProductView';
import { ratingText, stars, waLink } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name}: ${p.notes}. ${p.intro}`,
    alternates: { canonical: `/produk/${p.slug}` },
    openGraph: { images: [p.image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  const reviews = reviewsFor(p);
  const pairs =
    p.kind === 'parfum'
      ? [
          ...perfumes.filter((x) => x.slug !== p.slug && !x.soldOut && x.mood === p.mood),
          ...[...perfumes].sort((a, b) => b.popularity - a.popularity).filter((x) => x.slug !== p.slug && !x.soldOut),
        ]
          .filter((x, i, arr) => arr.findIndex((y) => y.slug === x.slug) === i)
          .slice(0, 4)
      : pick(['minggu-pagi', 'kopi-malam', 'senja-pantai', 'laut-biru']);
  const layers = p.pyramid
    ? [
        { layer: 'Aroma atas', when: '15 menit pertama', ...p.pyramid.top },
        { layer: 'Aroma tengah', when: '1 sampai 4 jam', ...p.pyramid.mid },
        { layer: 'Aroma dasar', when: 'Sampai 10 jam', ...p.pyramid.base },
      ]
    : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.intro,
    image: `${site.url}${p.image}`,
    brand: { '@type': 'Brand', name: site.name },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'IDR',
      lowPrice: minPrice(p),
      highPrice: Math.max(...p.variants.map((v) => v.price)),
      availability: p.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <ProductView p={p} />

      {layers.length > 0 && (
        <section className="container-page pt-24 sm:pt-30">
          <div className="mb-11 text-center">
            <p className="lbl mb-3.5">Piramida aroma</p>
            <h2 className="serif text-[30px] sm:text-[38px]">Tiga lapis, satu cerita.</h2>
          </div>
          <div className="grid gap-12 text-center sm:grid-cols-3 sm:gap-6">
            {layers.map((n) => (
              <div key={n.layer}>
                <div className="relative mx-auto size-[180px] overflow-hidden rounded-full bg-photo sm:size-[200px] lg:size-[220px]">
                  <Image src={noteImages[n.img].src} alt={noteImages[n.img].alt} fill sizes="220px" className="object-cover" />
                </div>
                <p className="lbl mt-6.5 mb-1.5">{n.layer}</p>
                <p className="mb-1 text-lg">{n.items}</p>
                <p className="text-[13px] text-muted">{n.when}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-16 grid max-w-[760px] gap-4.5">
            <Meter label="Ketahanan" value="8 sampai 10 jam" pct={78} />
            {p.sillage && <Meter label="Jejak wangi" value={p.sillage.label} pct={p.sillage.pct} />}
            {p.occasions && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="mr-1.5 text-muted">Cocok untuk:</span>
                {p.occasions.map((o) => <span key={o} className="border border-field px-3 py-1">{o}</span>)}
              </div>
            )}
          </div>
        </section>
      )}

      {p.story && (
        <section aria-label={`Suasana ${p.name}`} className="relative mt-24 h-[520px] overflow-hidden bg-[#8fa3ae] sm:mt-30 sm:h-[680px]">
          <Image src={p.story.image} alt="" fill sizes="100vw" className="object-cover object-[70%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top_right,rgba(10,14,30,0.55)_0%,rgba(10,14,30,0.08)_55%,rgba(10,14,30,0)_80%)]" />
          <div className="absolute right-6 bottom-14 left-6 max-w-[520px] text-white sm:right-auto sm:bottom-16 sm:left-14">
            <p className="mb-3 text-[11px] font-medium tracking-[0.24em]">{p.story.label}</p>
            <p className="serif text-[32px] leading-[1.12] sm:text-[44px]">{p.story.title}</p>
          </div>
        </section>
      )}

      <section id="ulasan" className="container-page grid items-start gap-12 pt-24 sm:pt-30 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
        <div>
          <p className="lbl mb-3.5">Ulasan</p>
          <p className="serif text-[56px] leading-none">{ratingText(p.rating)}</p>
          <p className="mt-1.5 mb-5 text-[13px] text-muted">
            <span className="text-navy" aria-hidden="true">{stars(p.rating)}</span> dari {p.reviewCount} ulasan
          </p>
          <div className="grid gap-2 text-xs">
            {ratingBars(p.rating).map((b) => (
              <div key={b.star} className="grid grid-cols-[24px_1fr_36px] items-center gap-2.5">
                <span>{b.star}★</span>
                <span className="h-0.5 bg-line"><span className="block h-0.5 bg-ink" style={{ width: `${b.pct}%` }} /></span>
                <span className="text-right text-muted">{b.pct}%</span>
              </div>
            ))}
          </div>
          <a
            href={waLink(`Halo Kirana, saya mau kirim ulasan untuk ${p.name}: `)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-[46px] items-center border border-ink px-5.5 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-ink hover:text-white"
          >
            Kirim ulasan via WhatsApp
          </a>
        </div>
        <div className="border-t border-line">
          {reviews.map((r) => (
            <article key={r.title} className="border-b border-line py-6.5">
              <div className="mb-2 flex justify-between gap-3 text-xs">
                <span className="tracking-[0.1em] text-navy" aria-label={`${r.stars} dari 5 bintang`}>{stars(r.stars)}</span>
                <span className="text-muted">{r.date}</span>
              </div>
              <p className="mb-1.5 text-base font-medium">{r.title}</p>
              <p className="mb-2.5 text-body">{r.text}</p>
              <p className="text-xs text-muted">{r.meta} · Pembeli terverifikasi</p>
            </article>
          ))}
          <p className="pt-4 text-xs text-faint">Contoh ulasan untuk tema showcase.</p>
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="container-page pt-24 pb-24 sm:pt-30 sm:pb-30">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="serif text-[28px] sm:text-[34px]">Lengkapi koleksimu</h2>
            <Link href="/koleksi" className="link-u">Lihat semua parfum</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {pairs.map((x) => <ProductCard key={x.slug} p={x} />)}
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

function Meter({ label, value, pct }: { label: string; value: string; pct: number }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between gap-4 text-[13px]">
        <span>{label}</span>
        <span className="text-right text-muted">{value}</span>
      </div>
      <div className="h-0.5 bg-line"><div className="h-0.5 bg-ink" style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
