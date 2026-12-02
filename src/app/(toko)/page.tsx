import Image from 'next/image';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { moodCount } from '@/content/catalog';
import { getProduct, pick } from '@/content/products';
import { homeReviews, moods, orderSteps, processSteps, services, stats, trust } from '@/content/site';
import { HeroCarousel, ProductTabs, SignaturePanel } from '@/sections/HomeInteractive';
import { consultLink } from '@/lib/utils';

export default function HomePage() {
  const signature = getProduct('minggu-pagi')!;
  const loved = pick(['minggu-pagi', 'kopi-malam', 'senja-pantai', 'rimba-hijau']);
  const fresh = pick(['laut-biru', 'batu-karang', 'bisik-lembut', 'pantulan']);

  return (
    <>
      <HeroCarousel />

      {/* Tentang Kirana */}
      <section id="cerita" className="mx-auto max-w-[920px] px-[var(--gutter)] pt-24 pb-24 text-center sm:pt-30 sm:pb-28">
        <p className="lbl mb-5.5">Tentang Kirana</p>
        <p className="serif mb-6.5 text-[28px] sm:text-[40px]">Kirana berarti cahaya. Kami meracik wangi yang lahir di Indonesia untuk menemani setiap langkahmu.</p>
        <p className="mx-auto max-w-[620px] text-[15px] text-muted">
          Setiap extrait de parfum kami diracik dari minyak wangi pilihan dengan konsentrasi tinggi, supaya wanginya bertahan seharian. Semuanya diisi satu per satu di studio kami di Semarang.
        </p>
        <dl data-reveal-stagger="" className="mt-14 grid border-t border-line sm:mt-16 sm:grid-cols-3">
          {stats.map((s, k) => (
            <div key={s.label} className={k === 1 ? 'border-line py-6 sm:border-x sm:px-4 sm:pt-7 sm:pb-0 max-sm:border-y' : 'py-6 sm:px-4 sm:pt-7 sm:pb-0'}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="serif text-[30px] sm:text-[32px]">{s.value}</dd>
              <dd className="mt-1 text-[13px] text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Aroma andalan */}
      <section className="container-page">
        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <div className="relative aspect-[4/5] bg-[#c9d7de] lg:aspect-auto lg:min-h-[760px]">
            <Image src="/images/signature.webp" alt="Botol Minggu Pagi di atas batu di antara jeruk nipis dan tangkai lavender" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center bg-soft px-6 py-12 sm:px-12 lg:px-16 lg:py-18">
            <p className="lbl mb-4">Aroma andalan</p>
            <h2 data-reveal="" className="serif mb-1 text-[40px] sm:text-[48px]">{signature.name}</h2>
            <p className="mb-5.5 text-[13px] tracking-[0.14em] text-muted">EXTRAIT DE PARFUM · UNISEX</p>
            <p className="mb-7 text-[15px] text-body">Seperti cucian yang dijemur di bawah matahari pagi. Segar, bersih, dan menenangkan, aroma yang paling sering dibeli ulang pelanggan kami.</p>
            <dl className="mb-7.5 border-t border-line-2">
              {[
                ['Atas', signature.pyramid!.top.items],
                ['Tengah', signature.pyramid!.mid.items],
                ['Dasar', signature.pyramid!.base.items],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_1fr] border-b border-line-2 py-3.5 sm:grid-cols-[110px_1fr]">
                  <dt className="lbl leading-[1.9]">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <SignaturePanel p={signature} />
            <p className="mt-4 text-xs text-muted">Termasuk vial 2 ml aroma pilihanmu dan bungkus kado.</p>
          </div>
        </div>
      </section>

      {/* Koleksi Tropis */}
      <section aria-label="Koleksi Tropis" className="relative mt-24 h-[620px] overflow-hidden bg-[#3f4c55] sm:mt-32 sm:h-[760px]">
        <Image src="/images/full-tropis.webp" alt="" fill sizes="100vw" className="object-cover object-[70%_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top_right,rgba(10,14,30,0.6)_0%,rgba(10,14,30,0.1)_55%,rgba(10,14,30,0)_80%)]" />
        <div className="absolute right-6 bottom-14 left-6 max-w-[560px] text-white sm:right-auto sm:bottom-16 sm:left-14">
          <p className="mb-3.5 text-[11px] font-medium tracking-[0.24em]">KOLEKSI TROPIS 2027</p>
          <h2 data-reveal="" className="serif mb-4 text-[36px] leading-[1.1] sm:text-[52px]">Garam laut, angin sore, dan kulit yang hangat matahari.</h2>
          <p className="mb-6.5 text-[15px] text-[#e4e7ea]">Lima aroma yang terinspirasi pulau-pulau di timur Indonesia.</p>
          <Link href="/koleksi?koleksi=tropis" className="link-u text-white">Jelajahi Koleksi Tropis</Link>
        </div>
      </section>

      {/* Proses */}
      <section className="container-page pt-24 sm:pt-32">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="lbl mb-3.5">Dari bahan ke botol</p>
            <h2 data-reveal="" className="serif text-[32px] sm:text-[40px]">Setiap botol melewati empat tahap.</h2>
          </div>
        </div>
        <ol data-reveal-stagger="" className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {processSteps.map((s) => (
            <li key={s.n} className="w-[72vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none">
              <div className="relative aspect-[3/4] overflow-hidden bg-photo">
                <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, 72vw" className="object-cover" />
              </div>
              <p className="mt-4.5 mb-1.5 text-xs tracking-[0.2em] text-navy">{s.n}</p>
              <p className="mb-1.5 text-[17px] font-medium">{s.title}</p>
              <p className="text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Suasana */}
      <section className="container-page pt-24 sm:pt-32">
        <div className="mb-8">
          <p className="lbl mb-3.5">Pilih menurut suasana</p>
          <h2 data-reveal="" className="serif text-[32px] sm:text-[40px]">Setiap wangi punya cerita.</h2>
        </div>
        <div data-reveal-stagger="" className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {moods.map((m) => (
            <Link key={m.id} href={`/koleksi?suasana=${m.id}`} className="lift group block">
              <div className="relative aspect-square overflow-hidden bg-photo">
                <Image src={m.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="mt-3.5 flex items-baseline justify-between gap-2">
                <span className="text-lg group-hover:underline group-hover:underline-offset-4">{m.label}</span>
                <span className="text-xs whitespace-nowrap text-muted">{moodCount(m.id)} aroma →</span>
              </div>
              <p className="mt-0.5 text-[13px] text-muted">{m.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Dua foto berdampingan, Kopi Malam */}
      <section aria-label="Kopi Malam" className="mt-24 grid sm:mt-32 md:grid-cols-2">
        <div className="relative aspect-square bg-[#cdd0d4] md:aspect-auto md:h-[720px]">
          <Image src="/images/full-tumpuk.webp" alt="Tiga botol Kirana disusun bertumpuk dengan bola kayu" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <Link href="/produk/kopi-malam" className="group relative block aspect-square bg-[#55595f] md:aspect-auto md:h-[720px]">
          <Image src="/images/full-kota.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,14,30,0.6)_0%,rgba(10,14,30,0)_50%)]" />
          <div className="absolute bottom-12 left-8 text-white sm:bottom-14 sm:left-12">
            <p className="mb-2.5 text-[11px] font-medium tracking-[0.24em]">AROMA MALAM</p>
            <p className="serif mb-3.5 text-[36px] leading-[1.1] sm:text-[40px]">Kopi Malam</p>
            <span className="link-u group-hover:opacity-80">Lihat Kopi Malam</span>
          </div>
        </Link>
      </section>

      {/* Tab produk */}
      <section className="container-page pt-24 sm:pt-32">
        <ProductTabs loved={loved} fresh={fresh} />
      </section>

      {/* Discovery set */}
      <section className="mt-24 bg-navy text-white sm:mt-32">
        <div className="grid md:grid-cols-2">
          <div className="px-[var(--gutter)] py-16 sm:py-24 md:pr-16 md:pl-[max(var(--gutter),calc((100vw-80rem)/2+var(--gutter)))]">
            <p className="mb-4 text-[11px] font-medium tracking-[0.22em] text-navy-soft">DISCOVERY SET</p>
            <h2 data-reveal="" className="serif mb-4.5 text-[34px] sm:text-[44px]">Belum yakin? Kenali enam aroma kami dulu.</h2>
            <p className="mb-8 max-w-[460px] text-[15px] text-navy-mist">Enam vial 2 ml dalam satu kotak. Rp149.000 kembali sebagai potongan saat kamu membeli botol 50 ml pertamamu.</p>
            <Link href="/produk/discovery-set" className="btn bg-white text-navy hover:bg-white/85">Pesan discovery set · Rp149.000</Link>
          </div>
          <div className="relative min-h-[360px] bg-navy-2 sm:min-h-[560px]">
            <Image src="/images/discovery.webp" alt="Kotak discovery set biru tua terbuka berisi enam vial" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Ulasan */}
      <section className="container-page pt-24 text-center sm:pt-32">
        <p className="lbl mb-3.5">Kata mereka</p>
        <h2 data-reveal="" className="serif mb-10 text-[32px] sm:text-[40px]">Dipakai setiap hari oleh pelanggan kami.</h2>
        <div data-reveal-stagger="" className="grid gap-5 text-left md:grid-cols-3">
          {homeReviews.map((r) => (
            <figure key={r.name} className="flex flex-col justify-between gap-7 border border-line p-7 sm:p-8">
              <blockquote>
                <span aria-label="5 dari 5 bintang" className="mb-3.5 block tracking-[0.12em] text-navy">★★★★★</span>
                <span className="text-base leading-[1.6] font-light">{r.text}</span>
              </blockquote>
              <figcaption className="flex justify-between gap-3 border-t border-line pt-4 text-xs">
                <span className="tracking-[0.14em]">{r.name}</span>
                <span className="text-muted">{r.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Layanan */}
      <section id="layanan" className="container-page pt-24 pb-24 sm:pt-32 sm:pb-32">
        <div className="mb-10 text-center">
          <p className="lbl mb-3.5">Layanan Kirana</p>
          <h2 data-reveal="" className="serif text-[32px] sm:text-[40px]">Sentuhan kecil yang membuatnya istimewa.</h2>
        </div>
        <div data-reveal-stagger="" className="grid gap-10 md:grid-cols-3 md:gap-5">
          {services.map((v) => (
            <div key={v.title} className="text-center">
              <div className="relative aspect-[4/3] overflow-hidden bg-photo">
                <Image src={v.image} alt={v.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-5 mb-1.5 text-xs font-semibold tracking-[0.2em] uppercase">{v.title}</p>
              <p className="mx-auto max-w-80 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
        <ul data-reveal-stagger="" className="mt-16 flex flex-wrap justify-center gap-x-7 gap-y-2 border-t border-line pt-8 text-xs tracking-[0.08em] text-muted sm:mt-18">
          {trust.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      {/* Cara pesan dan FAQ */}
      <section id="faq" className="container-page grid items-start gap-14 pb-24 sm:pb-32 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div id="cara-pesan" className="bg-soft px-6 py-10 sm:px-11 sm:py-12">
          <p className="lbl mb-3.5">Cara pesan</p>
          <h2 data-reveal="" className="serif mb-6 text-[30px] sm:text-[36px]">Empat langkah, lewat WhatsApp.</h2>
          <ol data-reveal-stagger="" className="mb-7.5 border-t border-line-2">
            {orderSteps.map((s, k) => (
              <li key={s} className="grid grid-cols-[44px_1fr] gap-3 border-b border-line-2 py-3.5">
                <span className="text-xs leading-[2] tracking-[0.2em] text-navy">0{k + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <a href={consultLink} target="_blank" rel="noopener noreferrer" className="btn w-full bg-ink text-white hover:bg-ink/85 sm:w-auto">Konsultasi aroma via WhatsApp</a>
        </div>
        <div>
          <p className="lbl mb-3.5">Pertanyaan umum</p>
          <h2 data-reveal="" className="serif mb-4 text-[30px] sm:text-[36px]">Sebelum kamu memilih.</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
