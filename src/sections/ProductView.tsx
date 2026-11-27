'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { QtyInput } from '@/components/QtyInput';
import { genderLabel } from '@/content/catalog';
import type { Product } from '@/content/types';
import { cn, ratingText, rupiah, stars, waLink } from '@/lib/utils';

const kindLabel = { parfum: 'Extrait de parfum', set: 'Set coba', travel: 'Travel spray' } as const;

export function ProductView({ p }: { p: Product }) {
  const { add, gift, setGift } = useCart();
  const images = [{ src: p.image, label: 'Foto botol' }, ...(p.gallery ?? [])];
  const [img, setImg] = useState(0);
  const [v, setV] = useState(0);
  const [qty, setQty] = useState(1);
  const [engrave, setEngrave] = useState('');

  const variant = p.variants[v];
  const canEngrave = p.kind === 'parfum' && variant.ml === 100;
  const has100 = p.kind === 'parfum' && p.variants.some((x) => x.ml === 100);
  const cleanEngrave = canEngrave ? engrave.trim().toUpperCase() : '';

  const orderMsg = [
    'Halo Kirana, saya mau pesan langsung:',
    `${p.name} ${variant.label} x${qty} (${rupiah(variant.price * qty)})`,
    cleanEngrave ? `Ukir nama: ${cleanEngrave}` : '',
    `Bungkus kado: ${gift ? 'ya' : 'tidak'}`,
    'Mohon info total dan ongkir ke alamat saya.',
  ]
    .filter(Boolean)
    .join('\n');

  const onAdd = () =>
    add({ slug: p.slug, name: p.name, size: variant.label, price: variant.price, image: p.image, qty, engrave: cleanEngrave || undefined });

  const sub = p.kind === 'parfum' && p.gender ? `${kindLabel.parfum} · ${genderLabel[p.gender]}` : kindLabel[p.kind];

  return (
    <section className="container-page pt-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
        <Link href="/" className="hover:text-ink">Beranda</Link> / <Link href="/koleksi" className="hover:text-ink">Semua parfum</Link> / <span className="text-ink">{p.name}</span>
      </nav>
      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        {/* Galeri */}
        <div className={cn('grid gap-3.5', images.length > 1 && 'md:grid-cols-[84px_minmax(0,1fr)]')}>
          {images.length > 1 && (
            <div className="no-scrollbar order-2 flex gap-2.5 overflow-x-auto md:order-1 md:flex-col md:overflow-visible">
              {images.map((x, k) => (
                <button
                  key={x.src}
                  type="button"
                  aria-label={x.label}
                  aria-pressed={k === img}
                  onClick={() => setImg(k)}
                  className={cn('relative h-[90px] w-[72px] shrink-0 overflow-hidden border bg-card md:h-[104px] md:w-full', k === img ? 'border-ink' : 'border-line hover:border-field')}
                >
                  <Image src={x.src} alt="" fill sizes="84px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="relative order-1 aspect-[4/5] overflow-hidden bg-card md:order-2">
            {images.map((x, k) => (
              <Image
                key={x.src}
                src={x.src}
                alt={k === 0 ? `Botol ${p.name}` : `${p.name}, ${x.label.toLowerCase()}`}
                fill
                priority={k === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn('object-cover transition-opacity duration-300', k === img ? (p.soldOut && k === 0 ? 'opacity-60' : 'opacity-100') : 'opacity-0')}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-[calc(var(--header-h)+28px)]">
          <p className="lbl mb-3">{sub}</p>
          <h1 className="serif mb-2 text-[40px] leading-[1.05] sm:text-[48px]">{p.name}</h1>
          <p className="mb-5 text-[13px] text-muted">
            <span className="tracking-[0.1em] text-navy" aria-hidden="true">{stars(p.rating)}</span> {ratingText(p.rating)} ·{' '}
            <a href="#ulasan" className="underline-offset-4 hover:underline">{p.reviewCount} ulasan</a>
          </p>
          <p className="mb-5.5 text-[26px]">{rupiah(variant.price)}</p>
          <p className="mb-6.5 text-[15px] text-body">{p.intro}</p>

          {p.variants.length > 1 ? (
            <>
              <p className="lbl mb-2.5 text-ink">Ukuran</p>
              <div role="group" aria-label="Ukuran" className="mb-5.5 flex gap-2">
                {p.variants.map((x, k) => (
                  <button
                    key={x.label}
                    type="button"
                    aria-pressed={k === v}
                    onClick={() => setV(k)}
                    className={cn('h-12 border px-5.5 text-[13px] transition-colors', k === v ? 'border-ink bg-ink text-white' : 'border-field bg-white hover:border-ink')}
                  >
                    {x.label} <span className={cn('ml-1', k === v ? 'text-white/70' : 'text-muted')}>{rupiah(x.price)}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="mb-5.5 text-[13px] text-muted">Isi: {variant.label}</p>
          )}

          {!p.soldOut && (
            <div className="mb-5.5 bg-soft px-5 py-4.5">
              <label className="flex cursor-pointer items-center gap-2.5 text-[13px]">
                <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="size-4 accent-ink" />
                Bungkus kado dan kartu ucapan, gratis
              </label>
              {canEngrave && (
                <div className="mt-3.5">
                  <label htmlFor="ukir" className="mb-1.5 block text-[13px]">
                    Ukir nama di botol <span className="text-muted">(maks. 12 huruf, gratis untuk 100 ml)</span>
                  </label>
                  <input
                    id="ukir"
                    type="text"
                    maxLength={12}
                    value={engrave}
                    onChange={(e) => setEngrave(e.target.value.replace(/[^a-zA-Z0-9 .&]/g, ''))}
                    placeholder="Contoh: NADIA"
                    className="field h-11 min-h-11 tracking-[0.2em] uppercase placeholder:tracking-normal placeholder:normal-case"
                  />
                </div>
              )}
              {has100 && !canEngrave && <p className="mt-2.5 text-xs text-muted">Pilih 100 ml untuk ukir nama di botol tanpa biaya.</p>}
            </div>
          )}

          {p.soldOut ? (
            <>
              <button type="button" disabled className="btn mb-3 w-full bg-ink/40 text-white">Stok habis</button>
              <a
                href={waLink(`Halo Kirana, kapan ${p.name} restock? Saya ingin dikabari.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full border border-ink hover:bg-ink hover:text-white"
              >
                Kabari saat restock
              </a>
            </>
          ) : (
            <>
              <div className="mb-3 flex gap-2.5">
                <QtyInput value={qty} onChange={(n) => setQty(Math.min(10, Math.max(1, n)))} label="jumlah" />
                <button type="button" onClick={onAdd} className="btn min-h-[52px] flex-1 bg-ink text-white hover:bg-ink/85">Tambah ke tas</button>
              </div>
              <a href={waLink(orderMsg)} target="_blank" rel="noopener noreferrer" className="btn min-h-[52px] w-full border border-ink hover:bg-ink hover:text-white">
                Pesan langsung via WhatsApp
              </a>
            </>
          )}

          <ul className="mt-5.5 grid gap-2 text-[13px] text-body">
            {p.kind === 'parfum' && <li>Gratis vial 2 ml aroma pilihanmu</li>}
            <li>Dikemas 1 sampai 2 hari kerja dari Semarang</li>
            <li>Bisa retur dalam 7 hari selama segel belum dibuka</li>
          </ul>

          <div className="mt-5.5 border-t border-line">
            <Acc title="Deskripsi" open>
              {p.description}
              {p.concentration ? ` Konsentrasi minyak wangi ${p.concentration}%, rata-rata bertahan 8 sampai 10 jam di kulit.` : ''}
            </Acc>
            <Acc title="Cara pakai">
              {p.kind === 'set'
                ? 'Coba satu aroma per hari. Teteskan atau oleskan di nadi, lalu perhatikan perubahannya dari pagi sampai sore.'
                : 'Semprotkan 2 sampai 3 kali di nadi dan belakang telinga dari jarak 15 cm. Jangan digosok.'}
            </Acc>
            <Acc title="Komposisi">Alkohol, parfum, aqua. Bebas paraben, tidak diuji pada hewan. Hindari kontak dengan mata.</Acc>
            <Acc title="Pengiriman dan retur">Pembayaran dikonfirmasi admin lewat WhatsApp. Retur dalam 7 hari untuk botol yang segelnya masih utuh.</Acc>
          </div>
        </div>
      </div>
    </section>
  );
}

function Acc({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex cursor-pointer justify-between py-4.5 text-xs font-medium tracking-[0.18em] uppercase">
        {title}
        <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="mb-4.5 text-body">{children}</p>
    </details>
  );
}
