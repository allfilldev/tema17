import { CartNotice } from '@/components/CartNotice';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ShowcaseCTA } from '@/components/ShowcaseCTA';

export default function TokoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Langsung ke konten
      </a>
      <Header />
      <main id="konten">{children}</main>
      <Footer />
      <ShowcaseCTA />
      <CartNotice />
    </>
  );
}
