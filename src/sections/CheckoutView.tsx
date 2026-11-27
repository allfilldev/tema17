'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { WaIcon } from '@/components/Icon';
import { getProduct } from '@/content/products';
import { payments, provinces, shipping, site } from '@/content/site';
import { cn, rupiah, waLink } from '@/lib/utils';

const fl = 'mb-1.5 block text-xs font-medium';
const fi = 'field placeholder:text-faint focus:border-ink focus:outline-none';

type Form = { nama: string; wa: string; email: string; prov: string; kota: string; kec: string; pos: string; alamat: string };

export function CheckoutView() {
  const { items, subtotal, discount, promo, ready, vial, gift, card, clear } = useCart();
  const [f, setF] = useState<Form>({ nama: '', wa: '', email: '', prov: 'Jawa Tengah', kota: '', kec: '', pos: '', alamat: '' });
  const [ship, setShip] = useState(shipping[0].id);
  const [pay, setPay] = useState(payments[0].id);
  const [sent, setSent] = useState(false);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  if (!ready) return <div className="min-h-[60vh]" />;

  if (sent && !items.length)
    return (
      <section className="container-page py-24 text-center">
        <p className="lbl mb-4 text-navy">Pesanan terkirim</p>
        <p className="serif mb-3 text-[32px]">Terima kasih, tasmu sudah dikosongkan.</p>
        <p className="mb-7 text-muted">Admin Kirana akan membalas di WhatsApp dengan total akhir dan cara bayar.</p>
        <Link href="/" className="btn bg-ink text-white hover:bg-ink/85">Kembali ke beranda</Link>
      </section>
    );

  if (!items.length)
    return (
      <section className="container-page py-24 text-center">
        <p className="serif mb-2 text-[30px]">Tas belanjamu masih kosong</p>
        <p className="mb-6.5 text-muted">Tambahkan parfum dulu sebelum checkout.</p>
        <Link href="/koleksi" className="btn bg-ink text-white hover:bg-ink/85">Lihat semua parfum</Link>
      </section>
    );

  const isSemarang = /semarang/i.test(f.kota);
  const shipOpt = shipping.find((s) => s.id === ship)!;
  const shipValid = !shipOpt.semarangOnly || isSemarang;
  const shipCost = shipValid ? shipOpt.price : 0;
  const payOpt = payments.find((p) => p.id === pay)!;
  const total = subtotal - discount + shipCost;
  const hasPerfume = items.some((i) => getProduct(i.slug)?.kind === 'parfum');
  const phone = f.wa ? `+62${f.wa.replace(/\D/g, '').replace(/^(62|0)+/, '')}` : '';

  const message = [
    'Halo Kirana, saya mau pesan:',
    ...items.map((it, i) => `${i + 1}. ${it.name} ${it.size} x${it.qty} = ${rupiah(it.price * it.qty)}${it.engrave ? ` (ukir nama: ${it.engrave})` : ''}`),
    '',
    ...(hasPerfume ? [`Vial gratis: ${vial}`] : []),
    `Bungkus kado: ${gift ? 'ya, dengan kartu ucapan' : 'tidak'}`,
    ...(gift && card.trim() ? [`Pesan kartu: "${card.trim()}"`] : []),
    `Subtotal: ${rupiah(subtotal)}`,
    ...(promo ? [`Kode promo: ${site.promo.code} (-${rupiah(discount)})`] : []),
    `Pengiriman: ${shipValid ? `${shipOpt.label} (${rupiah(shipOpt.price)})` : '(pilih ulang)'}`,
    `Pembayaran: ${payOpt.label}`,
    `Total: ${rupiah(total)}`,
    '',
    `Nama: ${f.nama || '(belum diisi)'}`,
    `WhatsApp: ${phone || '(belum diisi)'}`,
    ...(f.email ? [`Email: ${f.email}`] : []),
    `Alamat: ${[f.alamat, f.kec, f.kota, f.prov, f.pos].filter(Boolean).join(', ') || '(belum diisi)'}`,
  ].join('\n');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipValid) return;
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <>
      <ol aria-label="Langkah checkout" className="container-page flex flex-wrap items-center gap-x-4.5 gap-y-2 py-7 text-[11px] tracking-[0.18em]">
        <li className="text-muted">01 TAS ✓</li>
        <li aria-hidden="true" className="hidden w-14 border-t border-ink sm:block" />
        <li aria-current="step" className="font-semibold">02 DATA PENGIRIMAN</li>
        <li aria-hidden="true" className="hidden w-14 border-t border-field sm:block" />
        <li className={sent ? 'font-semibold text-navy' : 'text-faint'}>03 KONFIRMASI WHATSAPP</li>
      </ol>

      <form onSubmit={submit} className="container-page grid items-start gap-12 pt-2 pb-24 sm:pb-28 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div className="grid gap-12">
          <fieldset>
            <legend className="lbl mb-4.5 text-ink">Kontak</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="nama" className={fl}>Nama penerima</label>
                <input id="nama" required value={f.nama} onChange={set('nama')} placeholder="Nama lengkap tanpa simbol" autoComplete="name" className={fi} />
              </div>
              <div>
                <label htmlFor="wa" className={fl}>Nomor WhatsApp</label>
                <div className="flex">
                  <span className="flex h-12 items-center border border-r-0 border-field bg-soft px-3">+62</span>
                  <input id="wa" required type="tel" inputMode="numeric" pattern="[0-9 \-]{8,15}" value={f.wa} onChange={set('wa')} placeholder="812 3456 7890" autoComplete="tel-national" className={fi} />
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="email" className={fl}>Email <span className="font-normal text-muted">(opsional, untuk nota)</span></label>
              <input id="email" type="email" value={f.email} onChange={set('email')} placeholder="nama@email.com" autoComplete="email" className={fi} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="lbl mb-4.5 text-ink">Alamat pengiriman</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prov" className={fl}>Provinsi</label>
                <select id="prov" required value={f.prov} onChange={set('prov')} className={fi}>
                  {provinces.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="kota" className={fl}>Kota atau kabupaten</label>
                <input id="kota" required value={f.kota} onChange={set('kota')} placeholder="Contoh: Kota Semarang" autoComplete="address-level2" className={fi} />
              </div>
              <div>
                <label htmlFor="kec" className={fl}>Kecamatan</label>
                <input id="kec" required value={f.kec} onChange={set('kec')} placeholder="Contoh: Banyumanik" className={fi} />
              </div>
              <div>
                <label htmlFor="pos" className={fl}>Kode pos</label>
                <input id="pos" required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} value={f.pos} onChange={set('pos')} placeholder="50264" autoComplete="postal-code" className={fi} />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="alamat" className={fl}>Alamat lengkap</label>
              <textarea id="alamat" required rows={3} value={f.alamat} onChange={set('alamat')} placeholder="Nama jalan, nomor rumah, RT/RW, patokan" autoComplete="street-address" className="w-full resize-y border border-field px-3.5 py-3 placeholder:text-faint focus:border-ink focus:outline-none" />
            </div>
            <div className="mt-4 grid gap-1.5 bg-soft px-4.5 py-4 text-[13px]">
              <p className="font-semibold">Supaya paket tidak tertahan di kurir</p>
              <p className="text-body">Tulis nama dan alamat tanpa simbol khusus seperti titik, koma, atau tanda kurung.</p>
              <p className="text-body">Nomor HP cukup ditulis setelah +62, contoh 0812 ditulis 812.</p>
            </div>
          </fieldset>

          <fieldset>
            <legend className="lbl mb-4.5 text-ink">Pengiriman</legend>
            <div role="radiogroup" aria-label="Metode pengiriman" className="grid gap-2.5">
              {shipping.map((o) => {
                const disabled = !!o.semarangOnly && !isSemarang;
                const on = o.id === ship && !disabled;
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-disabled={disabled}
                    onClick={() => !disabled && setShip(o.id)}
                    className={cn('flex items-center gap-4 border bg-white px-5 py-4.5 text-left transition-colors', on ? 'border-ink' : 'border-field', disabled ? 'cursor-not-allowed opacity-50' : 'hover:border-ink')}
                  >
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-ink">
                      <span className={cn('size-2 rounded-full', on ? 'bg-ink' : 'bg-transparent')} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{o.label}</span>
                      <span className="block text-xs text-muted">{disabled ? 'Isi kota Semarang untuk memilih same day' : o.note}</span>
                    </span>
                    <span>{rupiah(o.price)}</span>
                  </button>
                );
              })}
            </div>
            {!shipValid && <p className="mt-2.5 text-xs text-[#b42318]">Same day hanya untuk Kota Semarang. Pilih Reguler atau Express.</p>}
          </fieldset>

          <fieldset>
            <legend className="lbl mb-4.5 text-ink">Pembayaran</legend>
            <div role="radiogroup" aria-label="Metode pembayaran" className="grid gap-2.5 sm:grid-cols-3">
              {payments.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={o.id === pay}
                  onClick={() => setPay(o.id)}
                  className={cn('border bg-white px-5 py-4.5 text-left transition-colors hover:border-ink', o.id === pay ? 'border-ink' : 'border-field')}
                >
                  <span className="block font-medium">{o.label}</span>
                  <span className="block text-xs text-muted">{o.note}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Nomor rekening atau kode QRIS dikirim admin setelah pesanan dikonfirmasi. Belum ada pembayaran di halaman ini.</p>
          </fieldset>
        </div>

        <aside aria-label="Ringkasan pesanan" className="bg-soft p-6 sm:p-8 lg:sticky lg:top-6">
          <p className="lbl mb-4.5 text-ink">Pesananmu</p>
          <ul>
            {items.map((it) => (
              <li key={it.key} className="flex items-center gap-4 py-2.5">
                <span className="relative h-20 w-16 shrink-0 bg-card">
                  <Image src={it.image} alt="" fill sizes="64px" className="object-cover" />
                  <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-ink text-[11px] text-white">{it.qty}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{it.name}</span>
                  <span className="block text-xs text-muted">{it.size}{it.engrave ? ` · ukir nama ${it.engrave}` : ''}</span>
                </span>
                <span className="text-[13px]">{rupiah(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3.5 grid gap-2 border-t border-line-2 pt-4 text-[13px]">
            <Row k="Subtotal" v={rupiah(subtotal)} />
            {discount > 0 && <Row k={`Kode ${site.promo.code}`} v={`-${rupiah(discount)}`} />}
            {hasPerfume && <Row k={`Vial 2 ml ${vial}`} v="Gratis" />}
            <Row k={gift ? 'Bungkus kado dan kartu' : 'Bungkus kado'} v={gift ? 'Gratis' : 'Tidak'} />
            <Row k={`Ongkir (${shipOpt.label})`} v={shipValid ? rupiah(shipOpt.price) : '-'} />
          </dl>
          <div className="mt-4 flex items-baseline justify-between border-t border-ink pt-4">
            <span className="font-medium">Total</span>
            <span className="text-[26px]">{rupiah(total)}</span>
          </div>
          <p className="lbl mt-6.5 mb-2">Pratinjau pesan ke admin</p>
          <div className="max-h-72 overflow-y-auto border border-line-2 bg-white p-4 text-[13px] leading-[1.6] whitespace-pre-line">{message}</div>
          <button type="submit" disabled={!shipValid} className="btn mt-4.5 min-h-14 w-full bg-ink text-white hover:bg-ink/85 disabled:bg-ink/40">
            <WaIcon /> Kirim pesanan via WhatsApp
          </button>
          {sent ? (
            <div role="status" className="mt-3.5 border border-navy bg-white p-4 text-[13px]">
              <p className="mb-2">WhatsApp sudah dibuka dengan pesananmu. Sudah terkirim ke admin?</p>
              <button type="button" onClick={clear} className="text-xs font-medium tracking-[0.12em] uppercase underline underline-offset-4">Ya, kosongkan tas</button>
            </div>
          ) : (
            <p className="mt-3 text-xs text-muted">Admin Kirana membalas dengan total akhir dan cara bayar. Jam layanan: {site.contact.hours}.</p>
          )}
        </aside>
      </form>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{k}</dt>
      <dd className="text-right">{v}</dd>
    </div>
  );
}
