'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { site } from '@/content/site';

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  /** Label ukuran, contoh "50 ml". */
  size: string;
  price: number;
  image: string;
  qty: number;
  /** Teks ukir nama, hanya untuk botol 100 ml. */
  engrave?: string;
};

type NewItem = Omit<CartItem, 'key'>;

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  discount: number;
  ready: boolean;
  promo: boolean;
  setPromo: (on: boolean) => void;
  /** Aroma vial 2 ml gratis. */
  vial: string;
  setVial: (v: string) => void;
  gift: boolean;
  setGift: (v: boolean) => void;
  card: string;
  setCard: (v: string) => void;
  add: (items: NewItem | NewItem[]) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** Barang yang baru ditambahkan, untuk popup "Masuk tas". */
  notice: CartItem[] | null;
  closeNotice: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = 'kirana-cart-v1';
const MAX_QTY = 10;

export const VIAL_OPTIONS = ['Senja Pantai', 'Laut Biru', 'Bisik Lembut', 'Batu Karang', 'Rimba Hijau', 'Hujan Kota'];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promo, setPromo] = useState(false);
  const [vial, setVial] = useState(VIAL_OPTIONS[0]);
  const [gift, setGift] = useState(true);
  const [card, setCard] = useState('');
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<CartItem[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        setItems(d.items ?? []);
        setPromo(!!d.promo);
        if (VIAL_OPTIONS.includes(d.vial)) setVial(d.vial);
        if (typeof d.gift === 'boolean') setGift(d.gift);
        setCard(d.card ?? '');
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, promo, vial, gift, card }));
    } catch {}
  }, [items, promo, vial, gift, card, ready]);

  const add = useCallback((input: NewItem | NewItem[]) => {
    const list = (Array.isArray(input) ? input : [input]).map((i) => ({
      ...i,
      engrave: i.engrave?.trim() || undefined,
      key: `${i.slug}:${i.size}:${i.engrave?.trim().toUpperCase() ?? ''}`,
    }));
    setItems((prev) => {
      let next = [...prev];
      for (const item of list) {
        const found = next.find((i) => i.key === item.key);
        next = found
          ? next.map((i) => (i.key === item.key ? { ...i, qty: Math.min(MAX_QTY, i.qty + item.qty) } : i))
          : [...next, { ...item, qty: Math.min(MAX_QTY, item.qty) }];
      }
      return next;
    });
    setNotice(list);
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) => setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, Math.max(1, qty)) } : i))),
    [],
  );
  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => {
    setItems([]);
    setPromo(false);
    setCard('');
  }, []);
  const closeNotice = useCallback(() => setNotice(null), []);

  const value = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
    const discount = promo ? Math.round((subtotal * site.promo.percent) / 100) : 0;
    return {
      items,
      ready,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      discount,
      promo,
      setPromo,
      vial,
      setVial,
      gift,
      setGift,
      card,
      setCard,
      add,
      setQty,
      remove,
      clear,
      notice,
      closeNotice,
    };
  }, [items, ready, promo, vial, gift, card, add, setQty, remove, clear, notice, closeNotice]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart harus dipakai di dalam CartProvider');
  return ctx;
}
