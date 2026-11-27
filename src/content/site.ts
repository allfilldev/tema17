export const site = {
  name: 'Kirana',
  legalName: 'Kirana Parfum Indonesia',
  url: 'https://tema16.allfilldev.com',
  description:
    'Kirana, extrait de parfum yang lahir di Indonesia. Diracik dari minyak wangi pilihan dan diisi satu per satu di studio kami di Semarang. Pesan lewat WhatsApp.',
  announcement: 'GRATIS VIAL 2 ML DAN BUNGKUS KADO UNTUK SETIAP BOTOL',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    maps: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    instagram: 'https://www.instagram.com/allfilldev',
    instagramHandle: '@allfilldev',
  },
  promo: { code: 'KIRANA10', percent: 10, note: 'Potongan 10% untuk pesanan pertama' },
};

export const nav = {
  left: [
    { id: 'koleksi', label: 'Koleksi', href: '/koleksi' },
    { id: 'discovery', label: 'Discovery set', href: '/produk/discovery-set' },
    { id: 'hadiah', label: 'Hadiah', href: '/#layanan' },
  ],
  right: [
    { id: 'cerita', label: 'Cerita', href: '/#cerita' },
    { id: 'kontak', label: 'Kontak', href: '#kontak' },
  ],
};

export const heroSlides = [
  { label: 'KOLEKSI TROPIS 2027', title: 'Wangi dari pulau-pulau yang kami cintai.', image: '/images/hero-1.webp', href: '/koleksi?koleksi=tropis', cta: 'Temukan koleksi' },
  { label: 'AROMA ANDALAN', title: 'Minggu Pagi, kini hadir dalam 100 ml.', image: '/images/hero-2.webp', href: '/produk/minggu-pagi', cta: 'Lihat Minggu Pagi' },
  { label: 'SET HADIAH', title: 'Hadiah yang diingat lama.', image: '/images/hero-3.webp', href: '/#layanan', cta: 'Lihat layanan hadiah' },
];

export const stats = [
  { value: '20 sampai 28%', label: 'konsentrasi minyak wangi' },
  { value: '8 sampai 10 jam', label: 'rata-rata bertahan di kulit' },
  { value: 'Diisi tangan', label: 'di studio kami di Semarang' },
];

export const processSteps = [
  { n: '01', title: 'Bahan pilihan', text: 'Minyak wangi pilihan seperti vetiver, nilam, dan melati, dicium satu per satu sebelum dipakai.', image: '/images/proses-bahan.webp', alt: 'Tangan memegang akar vetiver kering di atas nampan baja' },
  { n: '02', title: 'Diracik perfumer', text: 'Setiap formula diuji berulang kali sampai seimbang di kulit.', image: '/images/proses-racik.webp', alt: 'Perfumer mencelupkan strip kertas ke gelas kimia kecil' },
  { n: '03', title: 'Didiamkan enam minggu', text: 'Proses maserasi membuat aroma matang dan lebih tahan lama.', image: '/images/proses-maserasi.webp', alt: 'Deretan toples kaca besar berisi cairan parfum di rak baja' },
  { n: '04', title: 'Diisi dan diperiksa tangan', text: 'Setiap botol diberi nomor batch sebelum dikirim kepadamu.', image: '/images/proses-isi.webp', alt: 'Tangan bersarung memasang tutup botol parfum' },
];

export const moods = [
  { id: 'segar', label: 'Segar', desc: 'Jeruk, teh, dan angin laut', image: '/images/suasana-segar.webp' },
  { id: 'bunga', label: 'Bunga', desc: 'Melati, mawar, dan iris', image: '/images/suasana-bunga.webp' },
  { id: 'kayu', label: 'Kayu', desc: 'Nilam, cendana, dan gaharu', image: '/images/suasana-kayu.webp' },
  { id: 'hangat', label: 'Hangat', desc: 'Kopi, kakao, dan kelapa', image: '/images/suasana-hangat.webp' },
] as const;

export const homeReviews = [
  { text: 'Minggu Pagi jadi parfum harian saya. Wanginya masih tercium waktu pulang kerja.', name: 'NADIA, JAKARTA', meta: 'Minggu Pagi' },
  { text: 'Kemasannya rapi dan kartu ucapannya ditulis tangan. Cocok untuk hadiah.', name: 'RAKA, SURABAYA', meta: 'Set hadiah' },
  { text: 'Mulai dari discovery set, akhirnya beli Kopi Malam ukuran 100 ml. Hangat tapi tidak menyengat.', name: 'DIMAS, SEMARANG', meta: 'Kopi Malam' },
];

export const services = [
  { title: 'Bungkus kado', text: 'Kotak biru tua, pita, dan kartu ucapan tulisan tangan untuk setiap botol.', image: '/images/layanan-kado.webp', alt: 'Kotak hadiah biru tua dengan pita satin dan kartu' },
  { title: 'Ukir nama', text: 'Nama atau inisial diukir di botol 100 ml, tanpa biaya tambahan.', image: '/images/layanan-ukir.webp', alt: 'Alat ukir di kaca botol parfum, close-up' },
  { title: 'Konsultasi aroma', text: 'Ceritakan selera dan acaramu lewat WhatsApp, kami bantu pilihkan.', image: '/images/layanan-konsultasi.webp', alt: 'Tangan memegang ponsel di samping dua botol parfum' },
];

export const trust = ['Dikemas 1 sampai 2 hari kerja', 'Retur dalam 7 hari', 'Kemasan siap kado', 'Diracik di Indonesia', 'Pembayaran dikonfirmasi lewat WhatsApp'];

export const orderSteps = [
  'Pilih aroma dan ukuran, masukkan ke tas belanja.',
  'Pilih vial gratis, bungkus kado, dan kartu ucapan.',
  'Checkout, pesananmu terkirim ke WhatsApp admin.',
  'Bayar lewat transfer, QRIS, atau e-wallet. Paket dikirim beserta resi.',
];

export const faqs = [
  { q: 'Apakah parfum Kirana original?', a: 'Ya. Semua aroma diracik dan diisi sendiri di studio kami di Semarang, dengan nomor batch di setiap botol.' },
  { q: 'Berapa lama wanginya bertahan?', a: 'Rata-rata 8 sampai 10 jam di kulit, tergantung jenis kulit dan cuaca. Semprotkan di titik nadi supaya lebih awet.' },
  { q: 'Bagaimana kalau aromanya tidak cocok?', a: 'Coba dulu vial 2 ml gratis sebelum membuka botol. Botol yang segelnya belum dibuka bisa diretur dalam 7 hari.' },
  { q: 'Berapa lama pengiriman?', a: 'Pesanan dikemas 1 sampai 2 hari kerja. Lama pengiriman tergantung kota tujuan dan kurir yang dipilih.' },
  { q: 'Bisa dikirim langsung sebagai hadiah?', a: 'Bisa. Centang opsi hadiah di tas belanja, tulis pesan kartu, dan harga tidak dicantumkan di dalam paket.' },
  { q: 'Apa beda 50 ml dan 100 ml?', a: 'Isinya sama persis. Botol 100 ml lebih hemat per ml dan bisa diukir nama tanpa biaya tambahan.' },
];

export const shipping = [
  { id: 'reguler', label: 'Reguler', note: 'JNE atau J&T, 2 sampai 4 hari kerja', price: 15000 },
  { id: 'express', label: 'Express', note: '1 sampai 2 hari kerja', price: 25000 },
  { id: 'sameday', label: 'Same day', note: 'Khusus Kota Semarang, pesan sebelum 14.00', price: 30000, semarangOnly: true },
];

export const payments = [
  { id: 'transfer', label: 'Transfer bank', note: 'BCA, Mandiri, BRI' },
  { id: 'qris', label: 'QRIS', note: 'Semua aplikasi bank dan e-wallet' },
  { id: 'ewallet', label: 'E-wallet', note: 'GoPay, OVO, ShopeePay' },
];

export const provinces = [
  'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Bengkulu', 'Lampung',
  'DKI Jakarta', 'Banten', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur',
  'Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara',
  'Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara',
  'Maluku', 'Maluku Utara', 'Papua', 'Papua Barat', 'Papua Barat Daya', 'Papua Tengah', 'Papua Pegunungan', 'Papua Selatan',
];
