import Link from 'next/link';
import { preload } from 'react-dom';
import { cn } from '@/lib/utils';

const SRC = '/brand/allfilldev-logo.png';

/**
 * Logo All Fill Dev satu warna. Bentuknya diambil dari PNG sebagai mask (.afd-logo-mark di globals.css),
 * warnanya mengikuti token --color-logo di blok @theme, jadi logo bisa disesuaikan dengan warna tema.
 * Atur tinggi lewat className (contoh: h-10).
 */
export function Logo({ priority, className }: { priority?: boolean; className?: string }) {
  if (priority) preload(SRC, { as: 'image', fetchPriority: 'high' });
  return (
    <Link href="/" aria-label="Kirana, ke beranda" className={cn('inline-flex aspect-[480/335] shrink-0 text-logo', className)}>
      <span aria-hidden="true" className="afd-logo-mark" />
    </Link>
  );
}
