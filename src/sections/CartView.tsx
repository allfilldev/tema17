'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart, VIAL_OPTIONS } from '@/components/CartProvider';
import { QtyInput } from '@/components/QtyInput';
import { getProduct } from '@/content/products';
import { site } from '@/content/site';
import { cn, rupiah } from '@/lib/utils';

const EXTRAS = ['discovery-set', 'pantulan', 'travel-spray'];

export function CartView() {
  const { items, count, subtotal, discount, ready, setQty, remove, add, vial, setVial, gift, setGift, card, setCard, promo, setPromo } = useCart();
  const [code, setCode] = useState('');
  const [codeMsg, setCodeMsg] = useState('');

  const applyCode = () => {
    if (code.trim().toUpperCase() === site.promo.code) {
      setPromo(true);
      setCodeMsg(`Kode ${site.promo.code} dipakai: potongan ${site.promo.percent}%.`);
    } else {
      setCodeMsg('Kode tidak dikenal. Coba cek lagi ejaannya.');
    }
  };

  const extras = EXTRAS.map((s) => getProduct(s)!).filter((p) => !items.some((i) => i.slug === p.slug));
  const hasPerfume = items.some((i) => getProduct(i.slug)?.kind === 'parfum');

  return (
    <>
      <section className="container-page pt-10 sm:pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6">
          <h1 className="serif text-[34px] sm:text-[40px]">
            Tas belanja <span className="font-sans text-lg text-muted">({ready ? count : 0})</span>
          </h1>
          <Link href="/koleksi" className="link-u">Lanjut belanja</Link>
        </div>
      </section>

      {!ready ? (
        <div className="container-page min-h-[40vh]" />
      ) : items.length === 0 ? (
        <section className="container-page py-24 text-center">
          <p className="serif mb-2 text-[26px]">Tas belanjamu masih kosong</p>
          <p className="mb-6.5 text-muted">Belum yakin mau mulai dari mana? Discovery set berisi enam aroma kami.</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <Link href="/koleksi" className="btn bg-ink text-white hover:bg-ink/85">Lihat semua parfum</Link>
            <Link href="/produk/discovery-set" className="btn border border-ink hover:bg-ink hover:text-white">Discovery set</Link>
          </div>
        </section>
      ) : (
        <section className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <ul>
              {items.map((it) => (
                <li key={it.key} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-b border-line py-7 sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:gap-6">
                  <Link href={`/produk/${it.slug}`} className="relative h-[120px] bg-card sm:h-[165px]">
                    <Image src={it.image} alt={it.name} fill sizes="132px" className="object-cover" />
                  </Link>
                  <div>
                    <Link href={`/produk/${it.slug}`} className="text-[17px] font-medium hover:underline hover:underline-offset-4">{it.name}</Link>
                    <p className="mt-0.5 text-[13px] text-muted">{getProduct(it.slug)?.kind === 'parfum' ? `Extrait de parfum · ${it.size}` : it.size}</p>
                    {it.engrave && (
                      <p className="mt-0.5 text-[13px] text-muted">Ukir nama: <span className="tracking-[0.2em] text-ink">{it.engrave}</span></p>
                    )}
                    <p className="mt-1 text-[15px] sm:hidden">{rupiah(it.price * it.qty)}</p>
                    <div className="mt-4.5 flex items-center gap-5">
                      <QtyInput size="sm" value={it.qty} onChange={(n) => setQty(it.key, n)} label={it.name} />
                      <button type="button" onClick={() => remove(it.key)} className="py-2.5 text-[11px] tracking-[0.16em] uppercase underline underline-offset-[5px]">Hapus</button>
                    </div>
                  </div>
                  <p className="hidden text-[15px] whitespace-nowrap sm:block">{rupiah(it.price * it.qty)}</p>
                </li>
              ))}
            </ul>

            {hasPerfume && (
              <div className="border-b border-line py-8">
                <p className="lbl mb-1.5 text-ink">Vial 2 ml gratis</p>
                <p className="mb-4 text-[13px] text-muted">Pilih satu aroma untuk dicoba. Masuk ke paketmu tanpa biaya.</p>
                <div role="group" aria-label="Pilih vial" className="flex flex-wrap gap-2">
                  {VIAL_OPTIONS.map((label) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={vial === label}
                      onClick={() => setVial(label)}
                      className={cn('h-[42px] border px-4.5 text-[13px] transition-colors', vial === label ? 'border-ink bg-ink text-white' : 'border-field bg-white hover:border-ink')}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="py-8">
              <label className="flex cursor-pointer items-center gap-2.5">
                <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="size-4 accent-ink" />
                Ini hadiah: bungkus kado dan sertakan kartu ucapan
              </label>
              {gift && (
                <div className="mt-3.5">
                  <label htmlFor="kartu" className="mb-1.5 block text-[13px] text-muted">Pesan untuk kartu (ditulis tangan oleh tim kami)</label>
                  <textarea
                    id="kartu"
                    rows={3}
                    maxLength={200}
                    value={card}
                    onChange={(e) => setCard(e.target.value)}
                    placeholder="Selamat ulang tahun, semoga harimu sewangi Minggu pagi."
                    className="w-full resize-y border border-field px-3.5 py-3"
                  />
                  <p className="mt-1.5 text-xs text-muted">Harga tidak dicantumkan di dalam paket hadiah. {card.length}/200</p>
                </div>
              )}
            </div>
          </div>

          <aside aria-label="Ringkasan" className="bg-soft p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:mt-7">
            <p className="lbl mb-5 text-ink">Ringkasan</p>
            <dl className="grid gap-2.5">
              <Row k="Subtotal" v={rupiah(subtotal)} />
              {discount > 0 && <Row k={`Kode ${site.promo.code}`} v={`-${rupiah(discount)}`} />}
              {hasPerfume && <Row k={`Vial 2 ml (${vial})`} v="Gratis" />}
              <Row k="Bungkus kado" v={gift ? 'Gratis' : 'Tidak'} />
              <Row k="Ongkir" v={<span className="text-muted">Dihitung saat checkout</span>} />
            </dl>
            {promo ? (
              <p className="my-5.5 flex items-center justify-between gap-3 border border-navy bg-white px-3.5 py-3 text-[13px]">
                <span>Kode {site.promo.code} aktif</span>
                <button type="button" onClick={() => { setPromo(false); setCodeMsg(''); }} className="text-xs underline underline-offset-4">Lepas</button>
              </p>
            ) : (
              <div className="my-5.5">
                <form onSubmit={(e) => { e.preventDefault(); applyCode(); }} className="flex gap-1.5">
                  <label htmlFor="kode" className="sr-only">Kode promo</label>
                  <input id="kode" type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Kode promo" className="field h-[46px] min-h-[46px] flex-1 text-[13px] uppercase placeholder:normal-case" />
                  <button type="submit" className="h-[46px] border border-ink bg-white px-4.5 text-[11px] tracking-[0.16em] uppercase hover:bg-ink hover:text-white">Pakai</button>
                </form>
                <p className="mt-2 text-xs text-muted" aria-live="polite">{codeMsg || `Coba kode ${site.promo.code}: ${site.promo.note.toLowerCase()}.`}</p>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-line-2 pt-4.5">
              <span className="font-medium">Total</span>
              <span className="text-2xl">{rupiah(subtotal - discount)}</span>
            </div>
            <Link href="/checkout" className="btn mt-5.5 min-h-[54px] w-full bg-ink text-white hover:bg-ink/85">Lanjut ke checkout</Link>
            <p className="mt-3.5 text-xs text-muted">Pesanan dikirim ke admin lewat WhatsApp. Admin membalas dengan total akhir dan cara bayar.</p>
            <ul className="mt-4.5 grid gap-1.5 border-t border-line-2 pt-4.5 text-xs text-body">
              <li>Transfer bank, QRIS, atau e-wallet</li>
              <li>Retur dalam 7 hari selama segel utuh</li>
            </ul>
          </aside>
        </section>
      )}

      {ready && items.length > 0 && extras.length === 0 && <div className="h-24" />}

      {ready && extras.length > 0 && (
        <section className="container-page pt-20 pb-24 sm:pt-24 sm:pb-28">
          <h2 className="serif mb-6 text-[26px] sm:text-[30px]">Sering dibawa pulang bersama</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {extras.map((e) => (
              <div key={e.slug} className="flex items-center gap-4.5 border border-line p-3.5">
                <Link href={`/produk/${e.slug}`} className="relative h-[120px] w-24 shrink-0 bg-card">
                  <Image src={e.image} alt={e.name} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/produk/${e.slug}`} className="block font-medium hover:underline hover:underline-offset-4">
                    {e.name}
                    {e.kind === 'parfum' ? ` ${e.variants[0].label}` : ''}
                  </Link>
                  <span className="block text-xs text-muted">{e.notes}</span>
                  <span className="mt-1 mb-2.5 block">{rupiah(e.variants[0].price)}</span>
                  <button
                    type="button"
                    onClick={() => add({ slug: e.slug, name: e.name, size: e.variants[0].label, price: e.variants[0].price, image: e.image, qty: 1 })}
                    className="h-9 border border-ink bg-white px-3.5 text-[11px] tracking-[0.16em] uppercase hover:bg-ink hover:text-white"
                  >
                    Tambahkan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{k}</dt>
      <dd className="text-right">{v}</dd>
    </div>
  );
}
