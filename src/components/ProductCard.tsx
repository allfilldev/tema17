import Image from 'next/image';
import Link from 'next/link';
import { genderLabel, priceText } from '@/content/catalog';
import type { Product } from '@/content/types';
import { cn } from '@/lib/utils';

export function ProductCard({ p, showGender, sizes = '(min-width: 1024px) 25vw, 50vw', priority }: { p: Product; showGender?: boolean; sizes?: string; priority?: boolean }) {
  const tag = p.soldOut ? 'HABIS' : p.tag;
  return (
    <Link href={`/produk/${p.slug}`} className="lift group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <Image src={p.image} alt={`Botol ${p.name}`} fill sizes={sizes} priority={priority} className={cn('object-cover', p.soldOut && 'opacity-55')} />
        {tag && (
          <span className={cn('absolute top-3.5 left-3.5 bg-white px-2 py-1 text-[10px] font-semibold tracking-[0.16em]', tag === 'HABIS' ? 'text-faint' : 'text-navy')}>{tag}</span>
        )}
      </div>
      <div className="mt-3.5 flex justify-between gap-2.5">
        <p className="text-[15px] font-medium group-hover:underline group-hover:underline-offset-4">{p.name}</p>
        {showGender && p.gender && <p className="text-xs whitespace-nowrap text-muted">{genderLabel[p.gender]}</p>}
      </div>
      <p className="mt-0.5 mb-1.5 text-xs text-muted">{p.notes}</p>
      <p className="text-[13px]">{p.soldOut ? 'Stok habis' : priceText(p)}</p>
    </Link>
  );
}
