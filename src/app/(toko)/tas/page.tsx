import type { Metadata } from 'next';
import { CartView } from '@/sections/CartView';

export const metadata: Metadata = { title: 'Tas belanja', robots: { index: false } };

export default function TasPage() {
  return <CartView />;
}
