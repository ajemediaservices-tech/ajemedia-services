// Bangun editor TinaCMS (public/mc-admin/) hanya kalau kunci TinaCloud tersedia.
// Tanpa kunci, langkah ini dilewati supaya deploy website tetap jalan.
import { spawnSync } from 'node:child_process';

if (!process.env.NEXT_PUBLIC_TINA_CLIENT_ID || !process.env.TINA_TOKEN) {
  console.log('[tina] NEXT_PUBLIC_TINA_CLIENT_ID / TINA_TOKEN belum diisi, editor /mc-admin/ dilewati.');
  process.exit(0);
}

const r = spawnSync('npx', ['tinacms', 'build', '--skip-search-index'], { stdio: 'inherit', shell: process.platform === 'win32' });
process.exit(r.status ?? 1);
