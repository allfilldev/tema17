'use client';

import { cn } from '@/lib/utils';
import { Icon } from './Icon';

export function QtyInput({ value, onChange, label, size = 'md' }: { value: number; onChange: (n: number) => void; label: string; size?: 'sm' | 'md' }) {
  const h = size === 'sm' ? 'h-[42px]' : 'h-[52px]';
  const w = size === 'sm' ? 'w-[38px]' : 'w-11';
  return (
    <div className={cn('inline-flex items-center border border-field', h)}>
      <button type="button" aria-label={`Kurangi ${label}`} onClick={() => onChange(value - 1)} disabled={value <= 1} className={cn('flex h-full items-center justify-center disabled:opacity-35', w)}>
        <Icon name="minus" size={16} />
      </button>
      <span aria-live="polite" className="min-w-7 text-center">{value}</span>
      <button type="button" aria-label={`Tambah ${label}`} onClick={() => onChange(value + 1)} disabled={value >= 10} className={cn('flex h-full items-center justify-center disabled:opacity-35', w)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
