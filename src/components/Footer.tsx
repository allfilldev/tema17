import Link from 'next/link';
import { site } from '@/content/site';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';

const cols = [
  {
    title: 'Belanja',
    links: [
      { label: 'Semua parfum', href: '/koleksi' },
      { label: 'Koleksi Tropis', href: '/koleksi?koleksi=tropis' },
      { label: 'Discovery set', href: '/produk/discovery-set' },
      { label: 'Travel spray', href: '/produk/travel-spray' },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'Cara pesan', href: '/#cara-pesan' },
      { label: 'Layanan hadiah', href: '/#layanan' },
      { label: 'Pertanyaan umum', href: '/#faq' },
      { label: 'Tas belanja', href: '/tas' },
    ],
  },
];

export function Footer() {
  const c = site.contact;
  return (
    <footer id="kontak" className="bg-soft text-[13px]">
      <div className="container-page pt-14">
        <div className="grid items-end gap-8 border-b border-line pb-10 md:grid-cols-2 md:gap-10">
          <div>
            <p className="lbl mb-2">Surat dari Kirana</p>
            <p className="serif text-[24px] leading-[1.3] sm:text-[26px]">Kabar koleksi baru, restock, dan undangan pre-order lebih dulu.</p>
          </div>
          <NewsletterForm />
        </div>
        <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo className="mb-3.5 h-[46px]" />
            <p className="max-w-80 text-muted">Extrait de parfum yang lahir di Indonesia, diracik dari minyak wangi pilihan dan diisi satu per satu di studio kami.</p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] uppercase">{col.title}</p>
              <ul className="space-y-1 text-muted">
                {col.links.map((l) => (
                  <li key={l.label}><Link href={l.href} className="hover:text-ink">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] uppercase">Kontak</p>
            <ul className="space-y-1 text-muted">
              <li><a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp {c.whatsappDisplay}</a></li>
              <li><a href={`mailto:${c.email}`} className="hover:text-ink">{c.email}</a></li>
              <li><a href={c.maps} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{c.address}</a></li>
              <li>{c.hours}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 pb-7 text-xs text-muted">
          <span>© 2027 {site.legalName}</span>
          <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Instagram {c.instagramHandle}</a>
        </div>
      </div>
    </footer>
  );
}
