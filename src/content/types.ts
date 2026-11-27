export type Gender = 'wanita' | 'pria' | 'unisex';
export type Mood = 'segar' | 'bunga' | 'kayu' | 'hangat';
export type Kind = 'parfum' | 'set' | 'travel';

/** Foto bahan untuk piramida aroma. Satu foto bisa dipakai beberapa parfum. */
export type NoteImage = 'jeruk' | 'jeruk-es' | 'lavender' | 'bunga' | 'kayu' | 'cedar' | 'kopi';

export type Variant = { label: string; ml: number; price: number };

export type NoteLayer = { items: string; img: NoteImage };

export type Product = {
  slug: string;
  name: string;
  kind: Kind;
  gender?: Gender;
  mood?: Mood;
  /** Termasuk Koleksi Tropis 2027. */
  tropis?: boolean;
  tag?: 'BARU' | 'TERBATAS';
  soldOut?: boolean;
  /** Ringkasan aroma di kartu produk, contoh "Jeruk nipis · lavender · musk". */
  notes: string;
  /** Satu sampai dua kalimat di bawah harga. */
  intro: string;
  /** Isi tab Deskripsi. */
  description: string;
  variants: Variant[];
  image: string;
  /** Foto tambahan galeri detail produk. Foto pertama selalu `image`. */
  gallery?: { src: string; label: string }[];
  pyramid?: { top: NoteLayer; mid: NoteLayer; base: NoteLayer };
  /** Persen konsentrasi minyak wangi. */
  concentration?: number;
  /** Jejak wangi: label dan lebar bar (0 sampai 100). */
  sillage?: { label: string; pct: number };
  occasions?: string[];
  /** Foto lebar penuh di detail produk. */
  story?: { image: string; label: string; title: string };
  rating: number;
  reviewCount: number;
  popularity: number;
  addedAt: string;
};
