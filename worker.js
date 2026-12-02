// Worker kecil di depan file statis:
// 1. Semua akses ke www. atau http:// dialihkan permanen (301) ke https://ajemediaservices.com,
//    supaya Google hanya melihat satu versi website (tidak ada konten kembar).
// 2. Halaman khusus admin dikunci username + password (HTTP Basic Auth).
//    Username & password TIDAK ditulis di kode: simpan sebagai secret ADMIN_USER dan ADMIN_PASSWORD
//    di Cloudflare (Workers > ajemedia-services > Settings > Variables and Secrets).
const CANONICAL_HOST = 'ajemediaservices.com';

// Halaman yang hanya boleh dibuka admin. /brief/ (form klien) dan /tagihan/ (invoice untuk klien) tetap publik.
// Cocok dengan /admin, /admin/..., /invoice/..., /invoice.txt, /brief/lihat/... dan sejenisnya.
const PROTECTED = /^\/(admin|invoice|brief\/lihat)(\/|\.|$)/i;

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

    if (PROTECTED.test(normalizePath(url.pathname))) {
      const denied = await checkAdmin(request, env);
      if (denied) return denied;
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
