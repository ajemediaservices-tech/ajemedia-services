# ajemedia services: Landing Page

> Helped increase brand awareness and drive business revenue.

Landing page jasa website, Local SEO, Google Ads, dan maintenance. Dibuat dengan **Next.js 14 (App Router) + TypeScript**, CSS murni (tanpa Tailwind), lalu diekspor sebagai **website statis**. Font di-host sendiri lewat `@fontsource`.

Desain mengikuti aturan anti AI slop: tidak ada statistik/testimoni karangan, kontras teks lolos WCAG AA, alasan tiap keputusan visual ditulis di `app/globals.css`.

## Menjalankan di laptop

```bash
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_WA_NUMBER, contoh 6281234567890
npm run dev                  # buka http://localhost:3000
```

Build untuk produksi:

```bash
npm run build                # hasil statis ada di folder out/
npm start                    # cek hasil build di lokal
```

## Struktur

```
app/
  layout.tsx       metadata SEO, font Google
  page.tsx         susunan section
  globals.css      semua style + responsif
components/
  Hero.tsx         hero + maskot roket
  Navbar.tsx       menu + hamburger di HP
  ConsultForm.tsx  form "Sudah punya website?" → pilihan jasa → link WhatsApp
  Sections.tsx     keunggulan, rate card, bulanan, bundling, galeri, testimoni, cara kerja, kontak
  Rocket.tsx       logo roket, maskot hero, gunung low-poly
  Icon.tsx         ikon garis
lib/
  data.ts          SEMUA teks, harga, galeri, testimoni (edit di sini)
```

## Yang perlu diisi sebelum online

Semua ada di `lib/data.ts` dan `.env.local`:

1. **Nomor WhatsApp**: `NEXT_PUBLIC_WA_NUMBER`. Semua tombol "Pilih", "Jadwalkan Zoom", dan "Chat WhatsApp" membuka WhatsApp dengan pesan otomatis sesuai pilihan klien. Kalau nomor masih kosong, tombol hanya scroll ke bagian kontak.
2. **Paket Tugas Kuliah**: ganti `[HARGA]` dan `[WAKTU]` di `rates` dan `jenisJasa`.
3. **Testimoni**: isi `testimonials` dengan kutipan asli klien (minta izin untuk menampilkan nama). Selama masih kosong, section dan menu Testimoni otomatis disembunyikan, supaya tidak ada testimoni palsu yang tampil.
4. **Galeri**: simpan screenshot di `public/gallery/`, lalu isi `image: '/gallery/nama-file.jpg'`. Isi juga `url` kalau proyeknya bisa dikunjungi.

## Deploy

Karena hasilnya statis (`out/`), bisa di-hosting di Netlify, Cloudflare Pages, atau Vercel.

- **Netlify / Cloudflare Pages**: build command `npm run build`, publish directory `out`.
- **Vercel**: impor repo, otomatis terdeteksi sebagai Next.js.

Catatan: cek ketentuan paket gratis hosting yang dipilih. Paket gratis Vercel (Hobby) ditujukan untuk penggunaan non-komersial, sedangkan website jasa ini komersial.
