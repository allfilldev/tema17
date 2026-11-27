import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { ShowcaseCTA } from '@/components/ShowcaseCTA';
import { site } from '@/content/site';

/** Checkout memakai header dan footer ringkas supaya fokus ke pengisian data. */
export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-page grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-3 lg:h-[84px]">
          <Link href="/tas" className="text-[11px] font-medium tracking-[0.16em] uppercase underline-offset-4 hover:underline">
            <span aria-hidden="true">← </span>
            <span className="hidden sm:inline">Kembali ke tas</span>
            <span className="sm:hidden">Tas</span>
          </Link>
          <div className="flex flex-col items-center">
            <Logo priority className="h-8 lg:h-10" />
            <span className="mt-1 pl-[0.36em] text-[9px] tracking-[0.36em] text-muted">CHECKOUT</span>
          </div>
          <span className="hidden justify-self-end text-xs text-muted md:block">Data hanya dipakai untuk pengiriman</span>
        </div>
      </header>
      <main id="konten">{children}</main>
      <footer className="border-t border-line">
        <div className="container-page flex flex-wrap justify-between gap-3 py-5.5 text-xs text-muted">
          <span>© 2027 {site.legalName}</span>
          <span>Bantuan: WhatsApp {site.contact.whatsappDisplay} · {site.contact.email}</span>
        </div>
      </footer>
      <ShowcaseCTA />
    </>
  );
}
