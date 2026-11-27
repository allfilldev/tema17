import { site } from '@/content/site';

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');

/** Rating Indonesia dengan koma, contoh 4,9. */
export const ratingText = (n: number) => n.toFixed(1).replace('.', ',');

/** Bintang teks, contoh 4 menjadi "★★★★☆". */
export const stars = (n: number) => '★★★★★'.slice(0, Math.round(n)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(n));

/** Pesan WhatsApp standar All Fill Dev untuk semua tombol kontak. */
export const WA_MESSAGE = 'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.';

/** Link kontak standar All Fill Dev. */
export const WA_CONTACT_URL = 'https://wa.me/62895326422692?text=Halo%20All%20Fill%20Dev%2C%20saya%20sudah%20melihat%20katalog%20tema%20dan%20ingin%20konsultasi%20memilih%20tema%20yang%20cocok%20untuk%20usaha%20saya.';

/** Untuk alur pesanan yang menyusun pesan sendiri (checkout, pesan langsung dari halaman produk, konsultasi aroma). */
export const waLink = (text: string) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const consultLink = waLink('Halo Kirana, saya ingin konsultasi memilih aroma. Selera saya: ');
