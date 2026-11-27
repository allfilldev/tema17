import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="konten" className="container-page py-28 text-center">
        <p className="lbl mb-4">404</p>
        <h1 className="serif mb-4 text-4xl sm:text-5xl">Halaman tidak ditemukan</h1>
        <p className="mb-8 text-muted">Mungkin aroma ini sudah tidak dijual atau tautannya berubah.</p>
        <Link href="/koleksi" className="btn bg-ink text-white">Lihat semua parfum</Link>
      </main>
      <Footer />
    </>
  );
}
