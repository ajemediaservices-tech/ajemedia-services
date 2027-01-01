# ajemedia services

> Helped increase brand awareness and drive business revenue.

Website resmi **ajemedia services** (jasa website, website custom/aplikasi, Local SEO, Google Ads, dan maintenance) dalam Bahasa Indonesia (`/`) dan Bahasa Inggris (`/en/`). Dibuat dengan **Next.js 14 (App Router) + TypeScript**, CSS murni (tanpa Tailwind), diekspor sebagai **website statis (`out/`)**, dan dijalankan di depan **Cloudflare Workers Static Assets** (`worker.js`). Font di-host sendiri lewat `@fontsource`.

Desain mengikuti aturan anti AI slop: tidak ada statistik/testimoni karangan, kontras teks lolos WCAG AA, alasan tiap keputusan visual ditulis di `app/globals.css`.

## Menjalankan di laptop

```bash
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_WA_NUMBER, contoh 6281234567890
npm run dev                  # buka http://localhost:3000
```

Validasi konten & build produksi:

```bash
npm run check                # validasi keamanan & konsistensi content/
npm run build                # validasi konten + build statis ke folder out/
npm start                    # cek hasil build di lokal
```

## Struktur utama

```
app/
  (id)/              halaman Bahasa Indonesia (/, /layanan/, /artikel/, /tentang/, /brief/, /invoice/, /tagihan/, /contoh/*)
  (en)/              halaman Bahasa Inggris (/en/, /en/articles/)
  globals.css        seluruh style + responsif
  robots.ts          aturan crawler (memblokir /admin/, /mc-admin/, /invoice/, /tagihan/, /t/, /brief/)
  sitemap.ts         sitemap dinamis (ID, EN, layanan, artikel, kategori, kota)
components/          komponen UI, ConsultForm, OrderDialog, BriefApp, InvoiceApp, ClickTracker, demo/*
content/             SEMUA teks, harga, galeri, testimoni, promo, artikel (JSON & Markdown)
lib/                 pembaca data (data.ts, content.ts, en.ts, promo.ts), SEO (seo.ts), utilitas aman (share.ts)
public/admin/        halaman admin (Sveltia CMS) + config.yml
tina/                konfigurasi TinaCMS opsional untuk editor demo MC (/mc-admin/)
scripts/             validate-content.mjs (cek konten) & tina-build.mjs
worker.js            Cloudflare Worker: redirect 301 kanonis, header keamanan, Basic Auth admin, short-link invoice KV
wrangler.jsonc       konfigurasi deploy Cloudflare Workers + static assets + KV TAGIHAN
```

## Keamanan & Pengaturan Cloudflare Workers

`worker.js` berjalan di depan seluruh file statis (`run_worker_first: true`) untuk menangani:

1. **Redirect 301 kanonis**: `http://` dan `www.` otomatis dialihkan ke `https://ajemediaservices.com`.
2. **Header keamanan global**: `Strict-Transport-Security` (HTTPS kanonis), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, dan `Permissions-Policy`.
3. **Proteksi halaman internal (HTTP Basic Auth)**: `/admin/`, `/invoice/`, `/brief/lihat/`, dan `/api/tagihan` terkunci *fail-closed* dengan perbandingan `SHA-256` + `timingSafeEqual`.
   - Wajib atur secret **`ADMIN_USER`** dan **`ADMIN_PASSWORD`** di **Cloudflare Dashboard > Workers > `ajemedia-services` > Settings > Variables and Secrets**.
4. **Link invoice pendek (`/t/<kode>`)**: disimpan di Cloudflare KV binding **`TAGIHAN`** dengan masa berlaku 1 tahun, proteksi CSRF (`Origin`, `Sec-Fetch-Site`, `Content-Type: application/json`), dan batas ukuran payload.
5. **Privasi repositori**: disarankan menjadikan repositori GitHub ini **Private** karena `content/invoice.json` memuat nomor rekening bank dan `content/promo.json` memuat kode referral. Sveltia CMS dan Cloudflare Workers tetap berfungsi penuh dengan repo private.

## Halaman admin (edit tanpa coding)

Buka `https://ajemediaservices.com/admin`, masukkan login Basic Auth Cloudflare, lalu pilih **Sign In Using Access Token** dan tempel token GitHub.

Membuat token (sekali saja): GitHub > Settings > Developer settings > Personal access tokens > **Fine-grained tokens** > Generate new token.
Repository access: **Only select repositories**, pilih `ajemedia-services`. Permissions: **Contents: Read and write**.

Setiap klik Simpan di admin = 1 commit ke `main`, lalu Cloudflare build ulang (1–3 menit).
Kalau menambah kategori galeri baru, ubah di dua tempat: `galleryCategories` di `lib/data.ts` dan `options` kategori di `public/admin/config.yml`.

## Deploy

Dideploy ke **Cloudflare Workers** menggunakan `wrangler.jsonc` (`npm run build`, aset statis dari `out/`).
Untuk mengaktifkan editor visual demo MC (`/mc-admin/`), tambahkan build variables `NEXT_PUBLIC_TINA_CLIENT_ID` dan `TINA_TOKEN` dari TinaCloud (jika kosong, build tetap berjalan normal tanpa `/mc-admin/`).
