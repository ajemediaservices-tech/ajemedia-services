import { defineConfig } from 'tinacms';

/*
  TinaCMS untuk contoh website MC (/contoh/mc/).
  Klien membuka /mc-admin/, login dengan email (TinaCloud), lalu mengklik teks atau foto di halaman untuk mengubahnya.
  Hanya isi yang bisa diubah; tata letak tetap di kode.

  Butuh dua variabel lingkungan saat build di Cloudflare (bukan rahasia di repo):
    NEXT_PUBLIC_TINA_CLIENT_ID  dari app.tina.io > proyek > Overview
    TINA_TOKEN                  dari app.tina.io > proyek > Tokens (read-only)
  Tanpa keduanya, `npm run build` melewati Tina dan halaman tetap tampil dari content/demo/mc.json.
*/

const branch = process.env.TINA_BRANCH || process.env.WORKERS_CI_BRANCH || process.env.CF_PAGES_BRANCH || 'main';

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: { outputFolder: 'mc-admin', publicFolder: 'public' },
  media: { tina: { mediaRoot: 'uploads/mc', publicFolder: 'public' } },
  schema: {
    collections: [
      {
        name: 'mc',
        label: 'Website MC',
        path: 'content/demo',
        format: 'json',
        match: { include: 'mc' },
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/contoh/mc/',
        },
        fields: [
          { type: 'string', name: 'name', label: 'Nama', required: true },
          { type: 'string', name: 'role', label: 'Profesi dan kota' },
          { type: 'string', name: 'lead', label: 'Kalimat nilai diri', ui: { component: 'textarea' } },
          { type: 'image', name: 'photo', label: 'Foto MC (bagian atas, tegak 4:5)' },
          {
            type: 'object', name: 'showreel', label: 'Showreel',
            fields: [
              { type: 'string', name: 'title', label: 'Judul' },
              { type: 'string', name: 'caption', label: 'Keterangan' },
              { type: 'string', name: 'video', label: 'Link video YouTube (opsional)' },
            ],
          },
          {
            type: 'object', name: 'strengths', label: 'Keunggulan (3 poin)', list: true,
            ui: { itemProps: (i: { title?: string }) => ({ label: i?.title || 'Poin baru' }), max: 3 },
            fields: [
              { type: 'string', name: 'title', label: 'Judul' },
              { type: 'string', name: 'text', label: 'Penjelasan', ui: { component: 'textarea' } },
            ],
          },
          { type: 'string', name: 'eventsIntro', label: 'Pengantar jejak acara' },
          {
            type: 'object', name: 'events', label: 'Jejak acara', list: true,
            ui: { itemProps: (i: { title?: string }) => ({ label: i?.title || 'Acara baru' }) },
            fields: [
              { type: 'string', name: 'category', label: 'Jenis', options: ['Wedding', 'Corporate', 'Keluarga'] },
              { type: 'string', name: 'title', label: 'Nama acara' },
              { type: 'string', name: 'venue', label: 'Tempat' },
              { type: 'string', name: 'guests', label: 'Jumlah tamu' },
              { type: 'string', name: 'language', label: 'Bahasa' },
              { type: 'image', name: 'photo', label: 'Foto acara' },
            ],
          },
          { type: 'string', name: 'testimonialsIntro', label: 'Pengantar galeri testimoni', ui: { component: 'textarea' } },
          {
            type: 'object', name: 'testimonials', label: 'Galeri testimoni', list: true,
            ui: { itemProps: (i: { client?: string; event?: string }) => ({ label: i?.client || i?.event || 'Testimoni baru' }) },
            fields: [
              { type: 'string', name: 'client', label: 'Nama klien' },
              { type: 'string', name: 'role', label: 'Sebagai (misal: Pengantin)' },
              { type: 'string', name: 'event', label: 'Acara' },
              { type: 'string', name: 'quote', label: 'Kutipan klien', ui: { component: 'textarea' } },
              { type: 'image', name: 'photo', label: 'Foto' },
              { type: 'string', name: 'video', label: 'Link video YouTube atau Instagram (opsional)' },
            ],
          },
          { type: 'string', name: 'packagesIntro', label: 'Pengantar paket' },
          {
            type: 'object', name: 'packages', label: 'Paket', list: true,
            ui: { itemProps: (i: { name?: string }) => ({ label: i?.name || 'Paket baru' }) },
            fields: [
              { type: 'string', name: 'name', label: 'Nama paket' },
              { type: 'string', name: 'duration', label: 'Durasi' },
              { type: 'string', name: 'price', label: 'Harga (misal: Rp1.500.000)' },
              { type: 'string', name: 'includes', label: 'Isi paket', list: true },
            ],
          },
          {
            type: 'object', name: 'addon', label: 'Tambahan',
            fields: [
              { type: 'string', name: 'name', label: 'Nama' },
              { type: 'string', name: 'text', label: 'Keterangan' },
              { type: 'string', name: 'price', label: 'Harga' },
            ],
          },
          { type: 'string', name: 'packagesNote', label: 'Catatan paket', ui: { component: 'textarea' } },
          {
            type: 'object', name: 'bookedDates', label: 'Tanggal sudah terisi', list: true,
            ui: { itemProps: (i: { date?: string }) => ({ label: i?.date ? new Date(i.date).toLocaleDateString('id-ID', { dateStyle: 'long' }) : 'Tanggal baru' }) },
            fields: [
              { type: 'datetime', name: 'date', label: 'Tanggal', ui: { dateFormat: 'D MMMM YYYY' } },
              { type: 'string', name: 'note', label: 'Catatan pribadi (tidak tampil)' },
            ],
          },
          { type: 'string', name: 'steps', label: 'Langkah booking', list: true },
          { type: 'string', name: 'instagram', label: 'Instagram' },
        ],
      },
    ],
  },
});
