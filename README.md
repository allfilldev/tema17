# Kirana, Tema Toko Parfum

Showcase tema e-commerce Bratamedia: toko satu brand parfum lokal dengan nuansa premium. Beranda panjang bercerita tentang brand (proses, suasana, layanan) sebelum mengarah ke katalog, dengan banyak foto lebar penuh. Checkout via WhatsApp. Statis penuh, tanpa backend dan CMS.

## Stack
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4. Font self-host di `src/fonts`: Montserrat variable untuk teks dan Bodoni Moda variable (optical size) untuk judul.

## Jalankan
```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # cek build production
```

## Halaman
- `/` Beranda: hero carousel 3 slide lebar penuh, tentang Kirana, aroma andalan Minggu Pagi (pilih ukuran, pesan WhatsApp), foto lebar Koleksi Tropis, proses 4 tahap, pilih menurut suasana, dua foto berdampingan (Kopi Malam), tab Paling dicintai dan Baru, discovery set, ulasan, layanan (bungkus kado, ukir nama, konsultasi aroma), cara pesan, FAQ
- `/koleksi` Semua parfum: tab untuk siapa, filter suasana, ukuran, ketersediaan, Koleksi Tropis, urutan, pencarian, tile cerita Koleksi Tropis, banner discovery set
  - Tautan filter: `?untuk=wanita`, `?suasana=segar,bunga`, `?ukuran=100`, `?stok=tersedia`, `?koleksi=tropis`, `?urut=terbaru`, `?q=melati`
- `/produk/[slug]` Detail: galeri, ukuran, bungkus kado, ukir nama (khusus 100 ml), jumlah, tambah ke tas, pesan langsung via WhatsApp, piramida aroma, ketahanan dan jejak wangi, foto cerita lebar penuh, ulasan, lengkapi koleksimu. Stok habis memakai tombol "Kabari saat restock"
- `/tas` Tas belanja: ubah jumlah, hapus, pilih vial 2 ml gratis, opsi hadiah dan pesan kartu, kode promo KIRANA10, saran produk tambahan
- `/checkout` Form kontak dan alamat, pilihan kirim (same day hanya bila kota berisi "Semarang") dan bayar, pratinjau pesan, kirim pesanan ke WhatsApp

Tas belanja, vial, opsi hadiah, pesan kartu, dan kode promo disimpan di localStorage browser.

## Ubah konten
Semua konten ada di `src/content/`:
- `site.ts`: nama toko, kontak, pengumuman, kode promo, menu, slide hero, angka tentang Kirana, proses, suasana, ulasan beranda, layanan, cara pesan, FAQ, opsi kirim dan bayar
- `products.ts`: 12 parfum plus discovery set dan travel spray. Harga per ukuran, catatan aroma, piramida aroma, konsentrasi, jejak wangi, foto galeri, foto cerita, label BARU atau TERBATAS, stok habis
- `catalog.ts`: label, urutan, foto bahan untuk piramida aroma, ulasan contoh per produk
- Logo All Fill Dev: satu warna, ganti warnanya lewat token `--color-logo` (dan `--color-logo-light` untuk latar gelap) di `src/app/globals.css`
- Warna dan font: `src/app/globals.css` (blok `@theme`)

## Gambar
Gambar di `public/images/` hasil generate dari dokumen "Prompt Generate Gambar: Kirana". File asli (jpg) disimpan di luar repo, di `E-Commerce/_assets/kirana/raw/`, lalu dipotong dan dikonversi ke webp. Untuk mengganti, pakai nama dan ukuran yang sama:

| Folder | File | Ukuran |
|---|---|---|
| `images/produk/` | minggu-pagi, senja-pantai, kopi-malam, laut-biru, bisik-lembut, batu-karang, rimba-hijau | 1000x1250, latar abu terang |
| `images/produk/` | pantulan, kebun-melati, hujan-kota, gaharu, teluk-teduh, discovery-set, travel-spray | 1000x1250, latar abu terang |
| `images/produk/` | minggu-pagi-2 (model), -3 (bahan), -4 (kemasan), -5 (detail) | 1000x1250 |
| `images/` | signature | 1000x1250 |
| `images/` | proses-bahan, proses-racik, proses-maserasi, proses-isi | 900x1200 |
| `images/` | suasana-segar, suasana-bunga, suasana-kayu, suasana-hangat | 800x800 |
| `images/notes/` | jeruk-nipis, lavender, cedar | 600x600 |
| `images/` | full-tumpuk, full-kota | 1200x1200 |
| `images/` | hero-1, hero-2, hero-3 | 1600x880 |
| `images/` | full-tropis | 1920x1010 |
| `images/` | full-minggu-pagi | 1920x910 |
| `images/` | discovery | 1600x900 |
| `images/` | koleksi-tropis | 1240x940 |
| `images/` | layanan-kado, layanan-ukir, layanan-konsultasi | 800x600 |
| `images/` | untuk-wanita, untuk-pria, unisex | 1200x900, cadangan (blok "Untuk siapa" dihapus dari beranda) |

Piramida aroma parfum selain Minggu Pagi memakai ulang foto bahan dari suasana dan notes (atur di `noteImages`, `src/content/catalog.ts`). Setelah mengganti gambar, hapus folder `.next` supaya cache gambar lama tidak terpakai.

## Deploy
URL di `src/content/site.ts` (`site.url`) diisi `https://tema17.allfilldev.com`. Ganti kalau subdomainnya berbeda.
