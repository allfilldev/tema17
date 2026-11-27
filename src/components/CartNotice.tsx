'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { rupiah } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';

/** Popup "Ditambahkan ke tas" setelah produk ditambahkan. */
export function CartNotice() {
  const { notice, closeNotice } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    closeNotice();
  }, [pathname, closeNotice]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(closeNotice, 9000);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeNotice();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [notice, closeNotice]);

  if (!notice) return null;

  return (
    <div
      role="dialog"
      aria-label="Ditambahkan ke tas"
      className="fixed top-[76px] right-3 left-3 z-50 border border-navy bg-white p-5 shadow-[0_18px_44px_rgba(18,18,18,0.16)] sm:left-auto sm:w-[400px] lg:top-[92px] lg:right-10"
      style={{ animation: 'fade-in 200ms ease' }}
    >
      <div className="mb-3.5 flex items-center justify-between">
        <p className="lbl flex items-center gap-2 text-ink"><Icon name="check" size={16} stroke={2} /> Ditambahkan ke tas</p>
        <button type="button" aria-label="Tutup" onClick={closeNotice} className="-mr-2 inline-flex size-10 items-center justify-center">
          <Icon name="close" size={18} />
        </button>
      </div>
      <ul className="max-h-60 overflow-y-auto border-b border-line">
        {notice.map((it) => (
          <li key={it.key} className="flex items-center gap-3.5 pb-3.5">
            <span className="relative h-[80px] w-[64px] shrink-0 bg-card">
              <Image src={it.image} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{it.name}</span>
              <span className="block text-xs text-muted">
                {it.size} · {it.qty} botol{it.engrave ? ` · ukir ${it.engrave}` : ''}
              </span>
            </span>
            <span className="text-[13px]">{rupiah(it.price * it.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link href="/tas" className="btn min-h-12 border border-ink px-3">Lihat tas</Link>
        <Link href="/checkout" className="btn min-h-12 bg-ink px-3 text-white">Checkout</Link>
      </div>
    </div>
  );
}
