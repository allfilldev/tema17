'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { genderTabs, moodCount, moodLabel, sortOptions, sortProducts, type SortId } from '@/content/catalog';
import { perfumes } from '@/content/products';
import type { Gender, Mood } from '@/content/types';
import { cn } from '@/lib/utils';

const MOODS: Mood[] = ['segar', 'bunga', 'kayu', 'hangat'];
const SIZES = [50, 100];

const splitList = (v: string | null) => (v ? v.split(',').filter(Boolean) : []);

export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);

  const gender = (params.get('untuk') ?? '') as Gender | '';
  const moods = splitList(params.get('suasana')) as Mood[];
  const sizes = splitList(params.get('ukuran')).map(Number);
  const stock = params.get('stok') ?? '';
  const tropis = params.get('koleksi') === 'tropis';
  const q = (params.get('q') ?? '').trim();
  const sort = (sortOptions.some((s) => s.id === params.get('urut')) ? params.get('urut') : 'populer') as SortId;

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const s = next.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  };

  const toggle = <T extends string | number>(key: string, list: T[], val: T) => {
    const next = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
    update({ [key]: next.length ? next.join(',') : null });
  };

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer]);

  const list = useMemo(() => {
    const term = q.toLowerCase();
    const out = perfumes.filter((p) => {
      if (gender && p.gender !== gender) return false;
      if (moods.length && !(p.mood && moods.includes(p.mood))) return false;
      if (sizes.length && !p.variants.some((v) => sizes.includes(v.ml))) return false;
      if (stock === 'tersedia' && p.soldOut) return false;
      if (stock === 'habis' && !p.soldOut) return false;
      if (tropis && !p.tropis) return false;
      if (term && !`${p.name} ${p.notes} ${p.mood ?? ''} ${p.gender ?? ''}`.toLowerCase().includes(term)) return false;
      return true;
    });
    return sortProducts(out, sort);
  }, [gender, moods, sizes, stock, tropis, q, sort]);

  const filterCount = moods.length + sizes.length + (stock ? 1 : 0) + (tropis ? 1 : 0);
  const pristine = !gender && !filterCount && !q;
  const resetAll = () => router.replace(pathname, { scroll: false });

  const sidebar = (
    <div className="text-[13px]">
      <p className="lbl mb-2 text-ink">Suasana</p>
      {MOODS.map((m) => (
        <label key={m} className="flex cursor-pointer items-center gap-2.5 py-1.5">
          <input type="checkbox" checked={moods.includes(m)} onChange={() => toggle('suasana', moods, m)} className="size-4 accent-ink" />
          {moodLabel[m]} <span className="text-muted">({moodCount(m)})</span>
        </label>
      ))}
      <p className="lbl mt-6 mb-2 text-ink">Ukuran</p>
      {SIZES.map((s) => (
        <label key={s} className="flex cursor-pointer items-center gap-2.5 py-1.5">
          <input type="checkbox" checked={sizes.includes(s)} onChange={() => toggle('ukuran', sizes, s)} className="size-4 accent-ink" />
          {s} ml <span className="text-muted">({perfumes.filter((p) => p.variants.some((v) => v.ml === s)).length})</span>
        </label>
      ))}
      <p className="lbl mt-6 mb-2 text-ink">Ketersediaan</p>
      {[
        ['tersedia', 'Tersedia', perfumes.filter((p) => !p.soldOut).length],
        ['habis', 'Habis', perfumes.filter((p) => p.soldOut).length],
      ].map(([id, label, n]) => (
        <label key={id} className="flex cursor-pointer items-center gap-2.5 py-1.5">
          <input type="radio" name="stok" checked={stock === id} onChange={() => update({ stok: id as string })} className="size-4 accent-ink" />
          {label} <span className="text-muted">({n})</span>
        </label>
      ))}
      {stock && (
        <button type="button" onClick={() => update({ stok: null })} className="mt-1 text-xs text-muted underline underline-offset-4">Tampilkan semua stok</button>
      )}
      <p className="lbl mt-6 mb-2 text-ink">Koleksi</p>
      <label className="flex cursor-pointer items-center gap-2.5 py-1.5">
        <input type="checkbox" checked={tropis} onChange={() => update({ koleksi: tropis ? null : 'tropis' })} className="size-4 accent-ink" />
        Koleksi Tropis 2027 <span className="text-muted">({perfumes.filter((p) => p.tropis).length})</span>
      </label>
      <div className="mt-8 bg-soft p-5">
        <p className="mb-1.5 font-medium">Bingung memilih?</p>
        <p className="mb-3 text-xs text-muted">Mulai dari discovery set, enam vial 2 ml.</p>
        <Link href="/produk/discovery-set" className="text-[11px] font-medium tracking-[0.16em] uppercase underline underline-offset-[5px]">Lihat discovery set</Link>
      </div>
    </div>
  );

  return (
    <>
      <section className="container-page pt-6">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <Link href="/" className="hover:text-ink">Beranda</Link> / <span className="text-ink">{tropis ? 'Koleksi Tropis' : 'Semua parfum'}</span>
        </nav>
        <div className="mt-7 mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="lbl mb-3">{tropis ? 'Koleksi Tropis 2027' : 'Koleksi Kirana'}</p>
            <h1 className="serif text-[36px] leading-[1.1] sm:text-[44px]">{q ? `Hasil untuk "${q}"` : tropis ? 'Dari pulau-pulau di timur' : 'Semua parfum'}</h1>
          </div>
          <p className="max-w-[440px] text-muted">
            {tropis
              ? 'Lima aroma laut, karang, dan senja yang terinspirasi pulau-pulau di timur Indonesia.'
              : 'Dua belas extrait de parfum, tersedia 50 ml dan 100 ml. Setiap botol termasuk vial 2 ml dan bungkus kado.'}
          </p>
        </div>
        <div role="group" aria-label="Untuk siapa" className="no-scrollbar -mx-[var(--gutter)] flex gap-2.5 overflow-x-auto border-b border-line px-[var(--gutter)] pb-6">
          {genderTabs.map((t) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={gender === t.id}
              onClick={() => update({ untuk: t.id || null })}
              className={cn('h-[42px] shrink-0 border px-5 text-xs font-medium tracking-[0.14em] uppercase transition-colors', gender === t.id ? 'border-ink bg-ink text-white' : 'border-field bg-white hover:border-ink')}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container-page grid items-start gap-10 pt-7 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside aria-label="Filter" className="hidden lg:block">{sidebar}</aside>
        <div>
          <div className="mb-4.5 flex items-center justify-between gap-3 text-[13px] text-muted">
            <span aria-live="polite">{list.length} parfum</span>
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setDrawer(true)} className="inline-flex items-center gap-2 text-ink lg:hidden">
                <Icon name="filter" size={18} /> Filter{filterCount ? ` (${filterCount})` : ''}
              </button>
              <label className="flex items-center gap-1">
                <span className="hidden sm:inline">Urutkan:</span>
                <select value={sort} onChange={(e) => update({ urut: e.target.value === 'populer' ? null : e.target.value })} className="border-0 bg-transparent text-ink outline-none">
                  {sortOptions.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </label>
            </div>
          </div>

          {(filterCount > 0 || q) && (
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
              {q && <Chip label={`"${q}"`} onRemove={() => update({ q: null })} />}
              {moods.map((m) => <Chip key={m} label={moodLabel[m]} onRemove={() => toggle('suasana', moods, m)} />)}
              {sizes.map((s) => <Chip key={s} label={`${s} ml`} onRemove={() => toggle('ukuran', sizes, s)} />)}
              {stock && <Chip label={stock === 'habis' ? 'Habis' : 'Tersedia'} onRemove={() => update({ stok: null })} />}
              {tropis && <Chip label="Koleksi Tropis" onRemove={() => update({ koleksi: null })} />}
              <button type="button" onClick={resetAll} className="ml-1 text-muted underline underline-offset-4">Hapus semua</button>
            </div>
          )}

          {list.length === 0 ? (
            <div className="bg-soft px-6 py-16 text-center">
              <p className="serif mb-2 text-[26px]">Belum ada parfum yang cocok</p>
              <p className="mb-6 text-muted">Coba kurangi filter, atau ceritakan seleramu ke admin lewat WhatsApp.</p>
              <button type="button" onClick={resetAll} className="btn bg-ink text-white">Tampilkan semua parfum</button>
            </div>
          ) : (
            <div className="grid grid-flow-row-dense grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {list.map((p, k) => (
                <Fragment key={p.slug}>
                  {pristine && k === 3 && <StoryTile />}
                  <ProductCard p={p} showGender sizes="(min-width: 1024px) 26vw, (min-width: 768px) 33vw, 50vw" priority={k < 3} />
                </Fragment>
              ))}
            </div>
          )}
          <p className="mt-12 text-center text-xs text-muted">Menampilkan {list.length} dari {perfumes.length} parfum</p>
        </div>
      </section>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter">
          <button type="button" aria-label="Tutup filter" onClick={() => setDrawer(false)} className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col bg-white" style={{ animation: 'fade-in 200ms ease' }}>
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <p className="lbl text-ink">Filter</p>
              <button type="button" aria-label="Tutup filter" onClick={() => setDrawer(false)} className="-mr-2 inline-flex size-10 items-center justify-center">
                <Icon name="close" size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">{sidebar}</div>
            <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
              <button type="button" onClick={resetAll} className="btn min-h-12 border border-ink px-3">Reset</button>
              <button type="button" onClick={() => setDrawer(false)} className="btn min-h-12 bg-ink px-3 text-white">Lihat {list.length}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button type="button" onClick={onRemove} aria-label={`Hapus filter ${label}`} className="inline-flex h-8 items-center gap-1.5 border border-field px-3 hover:border-ink">
      {label} <Icon name="close" size={12} />
    </button>
  );
}

function StoryTile() {
  return (
    <Link href="/koleksi?koleksi=tropis" className="group relative col-span-2 block min-h-[340px] overflow-hidden bg-[#3f4c55] md:min-h-[470px]">
      <Image src="/images/koleksi-tropis.webp" alt="" fill sizes="(min-width: 768px) 52vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,14,30,0.6)_0%,rgba(10,14,30,0)_60%)]" />
      <div className="absolute right-6 bottom-6 left-6 text-white sm:right-9 sm:bottom-9 sm:left-9">
        <p className="mb-2.5 text-[11px] font-medium tracking-[0.24em]">KOLEKSI TROPIS 2027</p>
        <p className="serif mb-3.5 text-[26px] leading-[1.15] sm:text-[32px]">Lima aroma dari pulau-pulau di timur Indonesia.</p>
        <span className="link-u">Jelajahi koleksi</span>
      </div>
    </Link>
  );
}
