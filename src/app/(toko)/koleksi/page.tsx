import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { Catalog } from '@/sections/Catalog';

export const metadata: Metadata = {
  title: 'Semua parfum',
  description: 'Dua belas extrait de parfum Kirana dalam botol 50 ml dan 100 ml. Pilih menurut suasana: segar, bunga, kayu, atau hangat.',
  alternates: { canonical: '/koleksi' },
};

export default function KoleksiPage() {
  return (
    <>
      <Suspense fallback={<div className="container-page min-h-[70vh] pt-6" />}>
        <Catalog />
      </Suspense>

      <section className="container-page pt-24 pb-24 sm:pb-28">
        <div className="grid bg-navy text-white md:grid-cols-2">
          <div className="px-7 py-12 sm:px-12 sm:py-14">
            <p className="mb-3 text-[11px] font-medium tracking-[0.22em] text-navy-soft">DISCOVERY SET</p>
            <p className="serif mb-3.5 text-[28px] leading-[1.2] sm:text-[32px]">Coba enam aroma sebelum memilih botolmu.</p>
            <p className="mb-6.5 text-navy-mist">Rp149.000 kembali sebagai potongan untuk botol 50 ml pertamamu.</p>
            <Link href="/produk/discovery-set" className="btn min-h-12 bg-white text-navy hover:bg-white/85">Pesan discovery set</Link>
          </div>
          <div className="relative min-h-[280px] bg-navy-2 sm:min-h-[320px]">
            <Image src="/images/discovery.webp" alt="Enam vial berjajar di kotak biru tua" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
