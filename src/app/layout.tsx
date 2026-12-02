import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { CartProvider } from '@/components/CartProvider';
import { site } from '@/content/site';
import { RevealObserver } from '@/components/RevealObserver';
import './globals.css';

// Montserrat variable (tebal 100 sampai 900) untuk teks, Bodoni Moda variable (optical size) untuk judul. Self-host di repo.
const montserrat = localFont({
  src: '../fonts/Montserrat-Variable.woff2',
  weight: '100 900',
  variable: '--font-montserrat',
  display: 'swap',
});

const bodoni = localFont({
  src: '../fonts/BodoniModa-Variable.woff2',
  weight: '400 900',
  variable: '--font-bodoni',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Extrait de Parfum Indonesia`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', locale: 'id_ID', siteName: site.name, images: ['/images/hero-1.webp'] },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: '#1c2566' };

const storeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.contact.email,
  telephone: `+${site.contact.whatsapp}`,
  address: { '@type': 'PostalAddress', streetAddress: site.contact.address, addressLocality: 'Semarang', addressCountry: 'ID' },
  sameAs: [site.contact.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${montserrat.variable} ${bodoni.variable}`} suppressHydrationWarning>
      <head>
        {/* Tandai JS aktif sebelum halaman tampil, supaya animasi tidak berkedip. Tanpa JS, semua konten langsung terlihat. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CartProvider>{children}</CartProvider>
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
      </body>
    </html>
  );
}
