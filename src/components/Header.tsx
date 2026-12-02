'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/content/site';
import { cn } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';
import { Logo } from './Logo';

const allNav = [...nav.left, ...nav.right];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, ready } = useCart();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    if (search) inputRef.current?.focus();
  }, [search]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        setSearch(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const isActive = (href: string) => (href === '/koleksi' ? pathname.startsWith('/koleksi') : href.startsWith('/produk') && pathname === href);
  const cartLabel = ready && count > 0 ? `Tas belanja, ${count} barang` : 'Tas belanja';

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/koleksi?q=${encodeURIComponent(term)}` : '/koleksi');
  };

  const linkCls = (href: string) =>
    cn('border-b py-1.5 transition-colors', isActive(href) ? 'border-ink' : 'border-transparent hover:border-ink/40');

  return (
    <>
      <p className="bg-navy px-4 py-2.5 text-center text-[10px] font-medium tracking-[0.2em] text-white sm:text-[11px]">{site.announcement}</p>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="container-page grid h-[64px] grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-[78px] lg:gap-6">
          <div className="flex items-center">
            <button type="button" aria-label="Buka menu" aria-expanded={menu} onClick={() => setMenu(true)} className="-ml-2 inline-flex size-10 items-center justify-center lg:hidden">
              <Icon name="menu" size={22} />
            </button>
            <nav aria-label="Menu belanja" className="hidden gap-7 text-xs font-medium tracking-[0.14em] uppercase lg:flex">
              {nav.left.map((n) => (
                <Link key={n.id} href={n.href} className={linkCls(n.href)} aria-current={isActive(n.href) ? 'page' : undefined}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Logo priority className="h-9 lg:h-11" />
          <div className="flex items-center justify-end gap-6">
            <nav aria-label="Menu brand" className="hidden gap-7 text-xs font-medium tracking-[0.14em] uppercase lg:flex">
              {nav.right.map((n) => (
                <Link key={n.id} href={n.href} className={linkCls(n.href)}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="-mr-2 flex gap-0.5">
              <button type="button" aria-label="Cari parfum" aria-expanded={search} onClick={() => setSearch((s) => !s)} className="inline-flex size-10 items-center justify-center">
                <Icon name={search ? 'close' : 'search'} size={19} />
              </button>
              <Link href="/tas" aria-label={cartLabel} className="relative inline-flex size-10 items-center justify-center">
                <Icon name="bag" size={19} />
                {ready && count > 0 && (
                  <span key={count} className="cart-bump absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-navy px-1 text-[10px] font-semibold text-white">{count}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
        {search && (
          <div className="border-t border-line bg-white">
            <form role="search" onSubmit={submit} className="container-page flex items-center gap-3 py-4">
              <label htmlFor="cari" className="sr-only">Cari parfum</label>
              <Icon name="search" size={18} className="text-muted" />
              <input
                id="cari"
                ref={inputRef}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari aroma, contoh: melati, kopi, laut"
                className="h-11 flex-1 border-0 bg-transparent text-base outline-none placeholder:text-faint"
              />
              <button type="submit" className="btn min-h-11 bg-ink px-5 text-white">Cari</button>
            </form>
          </div>
        )}
      </header>

      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Tutup menu" onClick={() => setMenu(false)} className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-y-0 left-0 flex w-[min(86vw,360px)] flex-col bg-white" style={{ animation: 'fade-in 200ms ease' }}>
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Logo className="h-8" />
              <button type="button" aria-label="Tutup menu" onClick={() => setMenu(false)} className="-mr-2 inline-flex size-10 items-center justify-center">
                <Icon name="close" size={22} />
              </button>
            </div>
            <nav aria-label="Menu utama" className="flex flex-col px-5 py-4">
              {allNav.map((n) => (
                <Link key={n.id} href={n.href} onClick={() => setMenu(false)} className="serif border-b border-line py-4 text-[26px]">
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto border-t border-line px-5 py-5 text-[13px] text-muted">
              <p>WhatsApp {site.contact.whatsappDisplay}</p>
              <p>{site.contact.hours}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
