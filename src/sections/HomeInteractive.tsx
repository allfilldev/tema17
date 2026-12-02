'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/content/types';
import { heroSlides } from '@/content/site';
import { cn, rupiah, waLink } from '@/lib/utils';

const SLIDE_MS = 6500;

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sorotan"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative h-[min(82svh,640px)] overflow-hidden bg-[#56656e] sm:h-[min(86svh,780px)]"
    >
      {heroSlides.map((s, k) => (
        <div
          key={s.image}
          role="group"
          aria-roledescription="slide"
          aria-label={`${k + 1} dari ${n}`}
          aria-hidden={k !== i}
          className={cn('absolute inset-0 transition-opacity duration-1000 ease-out', k === i ? 'opacity-100' : 'pointer-events-none opacity-0')}
        >
          <Image src={s.image} alt="" fill priority={k === 0} sizes="100vw" className={cn('object-cover object-[70%_50%] sm:object-center', k === i && 'hero-zoom')} />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,14,30,0.62)_0%,rgba(10,14,30,0.18)_45%,rgba(10,14,30,0)_70%)] sm:bg-[linear-gradient(to_top_right,rgba(10,14,30,0.55)_0%,rgba(10,14,30,0.12)_50%,rgba(10,14,30,0)_75%)]" />
          <div className="container-page absolute inset-x-0 bottom-16 text-white sm:bottom-[72px]">
            <p className={cn('mb-4 text-[11px] font-medium tracking-[0.24em]', k === i && 'hero-in')}>{s.label}</p>
            <h2 style={{ '--d': 1 } as CSSProperties} className={cn('serif mb-7 max-w-[640px] text-[40px] leading-[1.05] sm:text-[56px] lg:text-[68px]', k === i && 'hero-in')}>{s.title}</h2>
            <Link href={s.href} tabIndex={k === i ? 0 : -1} style={{ '--d': 2 } as CSSProperties} className={cn('btn press bg-white text-ink hover:bg-white/85', k === i && 'hero-in')}>
              {s.cta}
            </Link>
          </div>
        </div>
      ))}
      <h1 className="sr-only">Kirana, extrait de parfum Indonesia</h1>
      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-1">
        {heroSlides.map((s, k) => (
          <button key={s.image} type="button" aria-label={`Tampilkan sorotan ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)} className="flex h-6 w-10 items-center justify-center">
            <span className={cn('block h-0.5 transition-all duration-300', k === i ? 'w-9 bg-white' : 'w-4 bg-white/45')} />
          </button>
        ))}
      </div>
    </section>
  );
}

export function SignaturePanel({ p }: { p: Product }) {
  const [v, setV] = useState(0);
  const variant = p.variants[v];
  const msg = `Halo Kirana, saya mau pesan ${p.name} ${variant.label} (${rupiah(variant.price)}).`;
  return (
    <>
      <div role="group" aria-label="Ukuran" className="mb-4.5 flex gap-2">
        {p.variants.map((x, k) => (
          <button
            key={x.label}
            type="button"
            aria-pressed={k === v}
            onClick={() => setV(k)}
            className={cn('h-11 border px-5 text-[13px] transition-colors', k === v ? 'border-ink bg-ink text-white' : 'border-field bg-white hover:border-ink')}
          >
            {x.label}
          </button>
        ))}
      </div>
      <p className="mb-5.5 text-[22px] font-medium">{rupiah(variant.price)}</p>
      <div className="flex flex-wrap gap-2.5">
        <Link href={`/produk/${p.slug}`} className="btn bg-ink text-white hover:bg-ink/85">Lihat detail</Link>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn border border-ink hover:bg-ink hover:text-white">Pesan via WhatsApp</a>
      </div>
    </>
  );
}

export function ProductTabs({ loved, fresh }: { loved: Product[]; fresh: Product[] }) {
  const [tab, setTab] = useState(0);
  const tabs = ['Paling dicintai', 'Baru'];
  const list = tab === 0 ? loved : fresh;
  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Pilihan parfum" className="flex gap-6 sm:gap-8">
          {tabs.map((t, k) => (
            <button
              key={t}
              id={`tab-${k}`}
              type="button"
              role="tab"
              aria-selected={k === tab}
              aria-controls="tab-panel"
              onClick={() => setTab(k)}
              className={cn('serif border-b pb-1.5 text-[24px] transition-colors sm:text-[28px]', k === tab ? 'border-ink text-ink' : 'border-transparent text-[#a1a1aa] hover:text-ink')}
            >
              {t}
            </button>
          ))}
        </div>
        <Link href="/koleksi" className="link-u">Lihat semua parfum</Link>
      </div>
      {/* key per tab: kartu muncul ulang bergantian setiap ganti tab. */}
      <div key={tab} data-reveal-stagger="" id="tab-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
