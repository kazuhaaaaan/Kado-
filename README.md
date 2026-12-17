# Website Ucapan Ulang Tahun (Surat Interaktif + Galeri Foto)

Website ucapan ulang tahun dengan alur:
1. **Amplop Tertutup** — Pengunjung mengetuk segel lilin untuk membuka amplop dengan animasi 3D.
2. **Surat Ucapan** — Kartu surat keluar dari amplop, muncul teks ucapan bertahap, disertai efek konfeti dan melodi ulang tahun lembut (opsional, bisa di-mute).
3. **Galeri Foto** — Saat di-scroll ke bawah, muncul foto-foto ala polaroid dengan caption dan tampilan *lightbox* saat foto diklik.

## Cara Customisasi (Nama, Teks, & Foto)

1. Siapkan foto-foto yang ingin ditampilkan, lalu salin ke folder `photos/` (format `.jpg`, `.jpeg`, `.png`, atau `.webp`).
2. Buka file [`config.js`](config.js) dengan Notepad / VS Code.
3. Ubah bagian berikut sesuai kebutuhan:
   - `recipientName`: Nama orang yang berulang tahun.
   - `senderName` & `letterClosing`: Nama/tanda tangan pengirim.
   - `letterParagraphs`: Isi pesan ucapan (setiap baris dalam tanda kutip menjadi satu paragraf).
   - `photos`: Ganti `src` menjadi nama file fotomu, misalnya `"photos/foto1.jpg"`, lalu sesuaikan `caption` dan `date`.
4. Simpan file, lalu buka `index.html` langsung di browser (Chrome/Edge/Safari).

## Cara Deploy Gratis (Supaya Bisa Dikirim Lewat Link)

Kamu bisa upload seluruh folder `birthday-letter-website` ini ke:
- **Netlify Drop** (`app.netlify.com/drop`) — tinggal drag & drop folder ini, langsung jadi link.
- **Vercel** atau **GitHub Pages**.
