/**
 * KONFIGURASI WEBSITE ULANG TAHUN
 * --------------------------------
 * Edit file ini untuk mengubah nama, isi surat ucapan,
 * dan daftar foto tanpa perlu mengubah HTML/CSS.
 */
window.BIRTHDAY_CONFIG = {
  // Judul tab browser
  pageTitle: "Selamat Ulang Tahun ✨",

  // Pengaturan musik latar:
  // - musicTheme: "romantic" (melodi piano hangat & menenangkan) atau "birthday" (Happy Birthday versi piano lembut)
  // - musicSrc: opsional, isi path file MP3 sendiri (misal "audio/lagu.mp3") kalau ingin pakai lagu favorit
  musicTheme: "romantic",
  musicSrc: "",

  // Informasi penerima & pengirim
  recipientName: "Bunga Adhelia Putri",
  senderName: "Rahasia",
  dateLabel: " Desember 2026",
  envelopeHint: "Ketuk segel untuk membuka surat",
  badgeText: "Special Delivery",

  // Teks ucapan di dalam surat (tiap item array = 1 paragraf)
  letterGreeting: "Untuk Bunga,",
  letterParagraphs: [
    "Selamat ulang tahun yaa Bunga semua doa terbaik di doakan untuk dirimu",
    "Terima kasih sudah jadi teman yang selalu baik, lucu, dan selalu ada. Semoga kedepannya dimudahkan untuk Rezeki, Kuliah, dan Problem yang datang.",
    "Jangan lupa untuk sesekali berhenti sebentar, lihat ke belakang, dan bangga sama dirimu. Kamu itu kuat dan selalu bisa tapi jangan lupa untuk meminta bantuan ketika ada sesuatu yang berat dan bercerita ketika sudah diluar nalar, tenang kamu bisa curhat ke aku aja kok gapapa."
  ],
  letterClosing: "Dengan hangat,",

  // Bagian tiup lilin (Make a Wish) di halaman awal sebelum buka surat
  wishEyebrow: "Make a Wish",
  wishTitle: "Tiup Lilin Ulang Tahunmu",
  wishSubtitle: "Pejamkan mata sebentar, buat satu harapan terbaikmu, lalu tiup lilinnya untuk membuka surat.",
  wishGrantedText: "✨ Lilin sudah padam — ada surat spesial untukmu!",

  // Bagian galeri foto di halaman bawah
  galleryEyebrow: "Kumpulan Momen",
  galleryTitle: "Potret & Kenangan",
  gallerySubtitle: "Sedikit rangkuman senyum, tawa, dan cerita yang sayang kalau dilewatkan.",

  // Daftar foto (taruh file foto asli di folder "photos/" lalu ganti path `src`-nya)
  photos: [
    {
      src: "photos/foto-1.svg",
      caption: "Senyum paling cerah di hari biasa",
      date: "Momen 01",
      alt: "Potret kenangan 1"
    },
    {
      src: "photos/foto-2.svg",
      caption: "Waktu sore lagi hangat-hangatnya",
      date: "Momen 02",
      alt: "Potret kenangan 2"
    },
    {
      src: "photos/foto-3.svg",
      caption: "Selalu punya cara bikin ketawa",
      date: "Momen 03",
      alt: "Potret kenangan 3"
    },
    {
      src: "photos/foto-4.svg",
      caption: "Langkah kecil menuju banyak mimpi baru",
      date: "Momen 04",
      alt: "Potret kenangan 4"
    },
    {
      src: "photos/foto-5.svg",
      caption: "Favorit di antara semua cerita",
      date: "Momen 05",
      alt: "Potret kenangan 5"
    },
    {
      src: "photos/foto-6.svg",
      caption: "Semoga selalu bahagia seperti hari ini",
      date: "Momen 06",
      alt: "Potret kenangan 6"
    }
  ],

  // Pesan penutup di bagian paling bawah
  footerQuote: "Semoga tahun ini membawa lebih banyak tawa, kesehatan, dan hal-hal yang selalu kamu impikan.",
  footerSignature: "Happy Birthday, Bunga!"
};
