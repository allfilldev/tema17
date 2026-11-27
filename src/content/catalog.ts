import { minPrice, perfumes } from './products';
import type { Gender, Mood, NoteImage, Product } from './types';

export const genderLabel: Record<Gender, string> = { wanita: 'Wanita', pria: 'Pria', unisex: 'Unisex' };

export const genderTabs: { id: Gender | ''; label: string }[] = [
  { id: '', label: 'Semua' },
  { id: 'wanita', label: 'Wanita' },
  { id: 'pria', label: 'Pria' },
  { id: 'unisex', label: 'Unisex' },
];

export const moodLabel: Record<Mood, string> = { segar: 'Segar', bunga: 'Bunga', kayu: 'Kayu', hangat: 'Hangat' };

export const moodCount = (m: Mood) => perfumes.filter((p) => p.mood === m).length;

export const noteImages: Record<NoteImage, { src: string; alt: string }> = {
  jeruk: { src: '/images/notes/jeruk-nipis.webp', alt: 'Jeruk nipis dibelah' },
  'jeruk-es': { src: '/images/suasana-segar.webp', alt: 'Irisan jeruk nipis di atas es' },
  lavender: { src: '/images/notes/lavender.webp', alt: 'Seikat lavender' },
  bunga: { src: '/images/suasana-bunga.webp', alt: 'Bunga melati dan kelopak mawar' },
  kayu: { src: '/images/suasana-kayu.webp', alt: 'Serutan kayu cendana' },
  cedar: { src: '/images/notes/cedar.webp', alt: 'Serutan kayu cedar' },
  kopi: { src: '/images/suasana-hangat.webp', alt: 'Biji kopi dan buah kakao' },
};

export const sortOptions = [
  { id: 'populer', label: 'Paling dicintai' },
  { id: 'terbaru', label: 'Terbaru' },
  { id: 'termurah', label: 'Harga terendah' },
  { id: 'termahal', label: 'Harga tertinggi' },
] as const;

export type SortId = (typeof sortOptions)[number]['id'];

export function sortProducts(list: Product[], sort: SortId) {
  const out = [...list];
  if (sort === 'terbaru') out.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  else if (sort === 'termurah') out.sort((a, b) => minPrice(a) - minPrice(b) || b.popularity - a.popularity);
  else if (sort === 'termahal') out.sort((a, b) => minPrice(b) - minPrice(a) || b.popularity - a.popularity);
  else out.sort((a, b) => b.popularity - a.popularity);
  // Stok habis selalu di akhir daftar.
  return out.sort((a, b) => Number(!!a.soldOut) - Number(!!b.soldOut));
}

/** Teks harga kartu: "Mulai Rp449.000" atau "Rp799.000 · 100 ml" bila hanya satu ukuran. */
export function priceText(p: Product) {
  const fmt = (n: number) => 'Rp' + n.toLocaleString('id-ID');
  if (p.variants.length === 1) return `${fmt(p.variants[0].price)} · ${p.variants[0].label}`;
  return `Mulai ${fmt(minPrice(p))}`;
}

type Review = { stars: number; date: string; title: string; text: string; meta: string };

const NAMES = ['Nadia, Jakarta', 'Raka, Surabaya', 'Dimas, Semarang', 'Salsa, Bandung', 'Yoga, Yogyakarta', 'Intan, Malang'];

/** Ulasan contoh per produk. Minggu Pagi punya ulasan khusus, produk lain memakai pola umum. */
export function reviewsFor(p: Product): Review[] {
  if (p.slug === 'minggu-pagi') {
    return [
      { stars: 5, date: '21 Nov 2026', title: 'Wangi bersih yang tahan seharian', text: 'Pakai jam 7 pagi, masih tercium waktu pulang kerja. Rekan kantor sampai tanya parfumnya apa.', meta: 'Nadia, Jakarta · 50 ml' },
      { stars: 5, date: '12 Nov 2026', title: 'Kado untuk istri, kemasannya rapi', text: 'Pilih 100 ml dengan ukir nama. Kotaknya rapi dan kartunya ditulis tangan.', meta: 'Raka, Surabaya · 100 ml' },
      { stars: 4, date: '3 Nov 2026', title: 'Segar, cocok untuk cuaca panas', text: 'Suka sekali. Bintang empat karena saya ingin jejak wanginya sedikit lebih kuat.', meta: 'Dimas, Semarang · 50 ml' },
    ];
  }
  const size = (i: number) => p.variants[i % p.variants.length].label;
  const seed = p.slug.length % 3;
  const n = (i: number) => NAMES[(seed * 2 + i) % NAMES.length];
  if (p.kind === 'set') {
    return [
      { stars: 5, date: '19 Nov 2026', title: 'Cara paling aman untuk memilih', text: 'Saya coba semuanya selama seminggu, lalu beli botol yang paling cocok. Potongannya langsung dihitung admin.', meta: `${n(0)} · Discovery set` },
      { stars: 5, date: '8 Nov 2026', title: 'Kotaknya cantik untuk hadiah', text: 'Saya kirim ke adik sebagai kado wisuda. Vialnya cukup untuk dipakai beberapa kali.', meta: `${n(1)} · Discovery set` },
      { stars: 4, date: '28 Okt 2026', title: 'Isinya pas untuk mencoba', text: 'Enam aroma yang berbeda karakter. Saya berharap ada pilihan isi yang bisa diganti.', meta: `${n(2)} · Discovery set` },
    ];
  }
  return [
    { stars: 5, date: '18 Nov 2026', title: 'Persis seperti deskripsinya', text: `${p.name} terasa ${p.notes.split(' · ')[0].toLowerCase()} di awal, lalu makin lembut di kulit. Sudah jadi parfum andalan saya.`, meta: `${n(0)} · ${size(0)}` },
    { stars: 5, date: '9 Nov 2026', title: 'Pengiriman cepat dan rapi', text: 'Paket sampai dua hari setelah transfer. Botolnya berat dan kokoh, vial gratisnya juga ikut.', meta: `${n(1)} · ${size(1)}` },
    { stars: 4, date: '30 Okt 2026', title: 'Wangi enak, butuh adaptasi', text: 'Di semprotan pertama terasa kuat, setelah sepuluh menit jadi pas. Akan beli lagi.', meta: `${n(2)} · ${size(0)}` },
  ];
}

/** Sebaran bintang untuk ringkasan ulasan, dihitung dari rating rata-rata. */
export function ratingBars(rating: number) {
  const five = Math.round(Math.min(95, Math.max(55, (rating - 4) * 100)));
  const four = Math.round((100 - five) * 0.75);
  const three = Math.round((100 - five - four) * 0.65);
  const two = Math.max(0, 100 - five - four - three - 0);
  return [
    { star: 5, pct: five },
    { star: 4, pct: four },
    { star: 3, pct: three },
    { star: 2, pct: two },
    { star: 1, pct: 0 },
  ];
}
