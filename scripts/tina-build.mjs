// Bangun editor TinaCMS (public/mc-admin/) hanya kalau kunci TinaCloud tersedia.
// Kalau kunci belum ada atau build Tina gagal, langkah ini dilewati supaya deploy website tetap jalan.
// Cari baris berawalan [tina] di log build Cloudflare untuk melihat apa yang terjadi.
import { spawnSync } from 'node:child_process';

const id = process.env.NEXT_PUBLIC_TINA_CLIENT_ID;
const token = process.env.TINA_TOKEN;
console.log(`[tina] NEXT_PUBLIC_TINA_CLIENT_ID: ${id ? 'ada' : 'TIDAK ADA'} | TINA_TOKEN: ${token ? 'ada' : 'TIDAK ADA'}`);

if (!id || !token) {
  console.log('[tina] Kunci belum lengkap di Build variables, editor /mc-admin/ dilewati.');
  process.exit(0);
}

const r = spawnSync('npx', ['tinacms', 'build', '--skip-search-index'], { stdio: 'inherit', shell: process.platform === 'win32' });
if (r.status !== 0) {
  console.log('[tina] GAGAL membangun editor /mc-admin/ (lihat pesan di atas). Website tetap dideploy tanpa editor.');
  process.exit(0);
}
console.log('[tina] Editor /mc-admin/ berhasil dibangun.');
