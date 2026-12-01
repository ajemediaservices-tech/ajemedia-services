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
content/           SEMUA teks, harga, galeri, testimoni (JSON, diedit lewat /admin)
lib/
  data.ts          membaca content/*.json dan memberi tipe
public/admin/      halaman admin (Sveltia CMS) + config.yml
```

## Halaman admin (edit tanpa coding)

Buka `https://ajemediaservices.com/admin`, pilih **Sign In Using Access Token**, lalu tempel token GitHub.

Membuat token (sekali saja): GitHub, Settings, Developer settings, Personal access tokens, **Fine-grained tokens**, Generate new token.
Repository access: **Only select repositories**, pilih `ajemedia-services`. Permissions: **Contents: Read and write**. Simpan tokennya di tempat aman.

Setiap klik Simpan di admin = 1 commit ke `main`, lalu Cloudflare build ulang (1 sampai 3 menit).
Yang bisa diedit: galeri (termasuk upload screenshot), rate card, layanan bulanan, bundling, nomor WhatsApp, catatan harga, testimoni, form konsultasi, keunggulan, cara kerja.
Desain dan tata letak tetap diubah lewat kode.

Kalau menambah kategori galeri baru, ubah di dua tempat: `galleryCategories` di `lib/data.ts` dan `options` kategori di `public/admin/config.yml`.

## Yang perlu diisi sebelum online

Semua bisa diisi lewat `/admin` (atau langsung di `content/*.json`):

1. **Nomor WhatsApp**: Pengaturan di admin (cadangan: variabel build `NEXT_PUBLIC_WA_NUMBER`). Semua tombol "Pilih", "Jadwalkan Zoom", dan "Chat WhatsApp" membuka WhatsApp dengan pesan otomatis sesuai pilihan klien. Kalau nomor masih kosong, tombol hanya scroll ke bagian kontak.
2. **Paket Tugas Kuliah**: ganti `[HARGA]` dan `[WAKTU]` di Rate Card dan Form Konsultasi.
3. **Testimoni**: isi menu Testimoni dengan kutipan asli klien (minta izin untuk menampilkan nama). Selama masih kosong, section dan menu Testimoni otomatis disembunyikan, supaya tidak ada testimoni palsu yang tampil.
4. **Galeri**: tambah proyek dan upload screenshot lewat menu Galeri. Isi Link kalau proyeknya bisa dikunjungi.

## Deploy

Karena hasilnya statis (`out/`), bisa di-hosting di Netlify, Cloudflare Pages, atau Vercel.

- **Netlify / Cloudflare Pages**: build command `npm run build`, publish directory `out`.
- **Vercel**: impor repo, otomatis terdeteksi sebagai Next.js.

Catatan: cek ketentuan paket gratis hosting yang dipilih. Paket gratis Vercel (Hobby) ditujukan untuk penggunaan non-komersial, sedangkan website jasa ini komersial.
