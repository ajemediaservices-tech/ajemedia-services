// Worker kecil di depan file statis:
// 1. Semua akses ke www. atau http:// dialihkan permanen (301) ke https://ajemediaservices.com,
//    supaya Google hanya melihat satu versi website (tidak ada konten kembar).
// 2. Halaman khusus admin dikunci username + password (HTTP Basic Auth).
//    Username & password TIDAK ditulis di kode: simpan sebagai secret ADMIN_USER dan ADMIN_PASSWORD
//    di Cloudflare (Workers > ajemedia-services > Settings > Variables and Secrets).
// 3. Link invoice pendek: admin menyimpan isi invoice di KV (POST /api/tagihan), klien membuka /t/<kode>.
const CANONICAL_HOST = 'ajemediaservices.com';
const SHORT_ID = /^\/t\/([A-Za-z0-9]{8})\/?$/;

// Halaman yang hanya boleh dibuka admin. /brief/ (form klien) dan /tagihan/ (invoice untuk klien) tetap publik.
// Cocok dengan /admin, /admin/..., /invoice/..., /invoice.txt, /brief/lihat/... dan sejenisnya.
const PROTECTED = /^\/(admin|invoice|brief\/lihat|api\/tagihan)(\/|\.|$)/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isOurDomain = url.hostname === CANONICAL_HOST || url.hostname === `www.${CANONICAL_HOST}`;
    if (isOurDomain && (url.hostname !== CANONICAL_HOST || url.protocol === 'http:')) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }

    const path = normalizePath(url.pathname);

    // Link pendek untuk klien (publik): /t/k7Xp2aQm -> /tagihan/#d=...
    const short = path.match(SHORT_ID);
    if (short) return openShortLink(short[1], url, env);

    if (PROTECTED.test(path)) {
      const denied = await checkAdmin(request, env);
      if (denied) return denied;
      if (/^\/api\/tagihan\/?$/i.test(path)) return createShortLink(request, url, env);
      const res = await env.ASSETS.fetch(request);
      // Jangan disimpan di cache browser/CDN bersama, dan jangan diindeks
      const out = new Response(res.body, res);
      out.headers.set('Cache-Control', 'private, no-store');
      out.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return out;
    }

    // Alamat workers.dev dan preview tetap jalan apa adanya untuk testing
    return env.ASSETS.fetch(request);
  },
};

// Samakan bentuk path sebelum dicocokkan, supaya trik seperti //admin atau /%61dmin tidak lolos
function normalizePath(path) {
  let p = path;
  try { p = decodeURIComponent(p); } catch { /* path aneh: cocokkan apa adanya */ }
  return p.replace(/\/{2,}/g, '/');
}

// Kembalikan Response penolakan, atau null kalau login benar
async function checkAdmin(request, env) {
  const user = env.ADMIN_USER;
  const pass = env.ADMIN_PASSWORD;
  // Gagal tertutup: kalau secret belum diatur, halaman admin tidak bisa dibuka sama sekali
  if (!user || !pass) {
    return new Response('Halaman admin belum diaktifkan: atur secret ADMIN_USER dan ADMIN_PASSWORD di Cloudflare.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  const header = request.headers.get('Authorization') || '';
  if (header.startsWith('Basic ')) {
    let given = '';
    try { given = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0))); } catch { /* header rusak */ }
    const i = given.indexOf(':');
    if (i > 0) {
      const okUser = await sameSecret(given.slice(0, i), user);
      const okPass = await sameSecret(given.slice(i + 1), pass);
      if (okUser && okPass) return null;
    }
  }

  return new Response('Khusus admin ajemedia services.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Admin ajemedia services", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

// Bandingkan lewat hash SHA-256 + timingSafeEqual, supaya lama proses tidak membocorkan isi password
async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

const plain = (body, status) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

// Admin (sudah login) menyimpan isi invoice, dapat kode 8 huruf.
// Kode diturunkan dari isi invoice (SHA-256), jadi invoice yang sama selalu dapat link yang sama
// dan tidak ada data ganda. Kode tidak bisa ditebak tanpa mengetahui isi invoicenya.
async function createShortLink(request, url, env) {
  if (request.method !== 'POST') return plain('Gunakan POST.', 405);
  // Tolak permintaan dari website lain yang menumpang login admin di browser (CSRF)
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return plain('Asal permintaan tidak diizinkan.', 403);
  if (!env.TAGIHAN) return plain('Penyimpanan link pendek (KV TAGIHAN) belum terpasang.', 503);

  let d = '';
  try { d = String((await request.json()).d || ''); } catch { /* body bukan JSON */ }
  // Isi harus berupa data invoice yang sah (base64url berisi JSON dengan daftar item), maks ~6 KB
  if (!/^[A-Za-z0-9_-]{16,8000}$/.test(d) || !isInvoice(d)) return plain('Data invoice tidak valid.', 400);

  const id = await shortId(d);
  if ((await env.TAGIHAN.get(id)) !== d) await env.TAGIHAN.put(id, d);
  return new Response(JSON.stringify({ id, url: `${url.origin}/t/${id}` }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

async function openShortLink(id, url, env) {
  if (!env.TAGIHAN) return plain('Link invoice sedang tidak tersedia. Hubungi ajemedia lewat WhatsApp.', 503);
  const d = await env.TAGIHAN.get(id);
  if (!d) return plain('Link invoice tidak ditemukan. Minta link baru ke ajemedia lewat WhatsApp.', 404);
  return new Response(null, {
    status: 302,
    headers: { Location: `${url.origin}/tagihan/#d=${d}`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}

function isInvoice(d) {
  try {
    const bin = atob(d.replace(/-/g, '+').replace(/_/g, '/'));
    const v = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    return Boolean(v) && Array.isArray(v.items);
  } catch {
    return false;
  }
}

const B62 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
async function shortId(d) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(d)));
  let id = '';
  for (let i = 0; i < 8; i++) id += B62[bytes[i] % 62];
  return id;
}
