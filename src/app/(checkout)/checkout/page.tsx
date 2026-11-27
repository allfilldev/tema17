import type { Metadata } from 'next';
import { CheckoutView } from '@/sections/CheckoutView';

export const metadata: Metadata = { title: 'Checkout', robots: { index: false } };

export default function CheckoutPage() {
  return <CheckoutView />;
}
