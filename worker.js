// Worker kecil di depan file statis:
// 1. Semua akses ke www. atau http:// dialihkan permanen (301) ke https://ajemediaservices.com,
//    supaya Google hanya melihat satu versi website (tidak ada konten kembar).
// 2. Semua respons dilengkapi header keamanan (HSTS, nosniff, SAMEORIGIN, Permissions-Policy, Referrer-Policy).
// 3. Halaman khusus admin dikunci username + password (HTTP Basic Auth).
//    Username & password TIDAK ditulis di kode: simpan sebagai secret ADMIN_USER dan ADMIN_PASSWORD
//    di Cloudflare (Workers > ajemedia-services > Settings > Variables and Secrets).
// 4. Link invoice pendek: admin menyimpan isi invoice di KV (POST /api/tagihan), klien membuka /t/<kode>.
const CANONICAL_HOST = 'ajemediaservices.com';
const SHORT_ID = /^\/t\/([A-Za-z0-9]{8})\/?$/;
const MAX_BODY_BYTES = 16_384;
const SHORT_TTL_SECONDS = 60 * 60 * 24 * 365; // 1 tahun, supaya KV tidak menumpuk selamanya

// Halaman yang hanya boleh dibuka admin. /brief/ (form klien) dan /tagihan/ (invoice untuk klien) tetap publik.
// Cocok dengan /admin, /admin/..., /invoice/..., /invoice.txt, /brief/lihat/... dan sejenisnya.
const PROTECTED = /^\/(admin|invoice|brief\/lihat|api\/tagihan)(\/|\.|$)/i;
// Halaman publik yang tidak boleh diindeks Google atau disimpan di cache bersama
const NOINDEX_PUBLIC = /^\/(tagihan|brief|mc-admin)(\/|\.|$)/i;
const NO_REFERRER_PUBLIC = /^\/tagihan(\/|\.|$)/i;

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

    const isHttpsCanonical = url.hostname === CANONICAL_HOST && url.protocol === 'https:';
    const path = normalizePath(url.pathname);
    if (path === null) return withSecurityHeaders(plain('Alamat tidak valid.', 400), { isHttpsCanonical, noIndex: true, noStore: true, noReferrer: true });

    // Link pendek untuk klien (publik): /t/k7Xp2aQm -> /tagihan/#d=...
    const short = path.match(SHORT_ID);
    if (short) {
      const res = await openShortLink(short[1], url, env);
      return withSecurityHeaders(res, { isHttpsCanonical, noIndex: true, noStore: true, noReferrer: true });
    }

    if (PROTECTED.test(path)) {
      const denied = await checkAdmin(request, env);
      if (denied) return withSecurityHeaders(denied, { isHttpsCanonical, noIndex: true, noStore: true, noReferrer: true });
      if (/^\/api\/tagihan\/?$/i.test(path)) {
        const res = await createShortLink(request, url, env);
        return withSecurityHeaders(res, { isHttpsCanonical, noIndex: true, noStore: true, noReferrer: true });
      }
      const res = await env.ASSETS.fetch(request);
      return withSecurityHeaders(res, { isHttpsCanonical, noIndex: true, noStore: true, noReferrer: true });
    }

    // Alamat workers.dev dan preview tetap jalan apa adanya untuk testing
    const res = await env.ASSETS.fetch(request);
    const noIndex = NOINDEX_PUBLIC.test(path);
    const noReferrer = NO_REFERRER_PUBLIC.test(path);
    return withSecurityHeaders(res, { isHttpsCanonical, noIndex, noStore: noIndex, noReferrer });
  },
};

function withSecurityHeaders(res, { isHttpsCanonical, noIndex = false, noStore = false, noReferrer = false }) {
  const out = new Response(res.body, res);
  out.headers.set('X-Content-Type-Options', 'nosniff');
  // SAMEORIGIN mengizinkan preview TinaCMS (/mc-admin/ -> /contoh/mc/) sekaligus mencegah clickjacking lintas situs
  out.headers.set('X-Frame-Options', 'SAMEORIGIN');
  out.headers.set('Referrer-Policy', noReferrer ? 'no-referrer' : 'strict-origin-when-cross-origin');
  out.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  if (isHttpsCanonical) out.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (noStore) out.headers.set('Cache-Control', 'private, no-store');
  if (noIndex) out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return out;
}

// Samakan bentuk path sebelum dicocokkan, supaya trik seperti //admin, /%61dmin, /%2561dmin,
// backslash, atau segmen /../ tidak bisa melewati aturan proteksi.
function normalizePath(path) {
  let p = path;
  for (let i = 0; i < 3; i++) {
    let decoded;
    try { decoded = decodeURIComponent(p); } catch { return null; }
    if (decoded === p) break;
    p = decoded;
  }
  if (p.includes('\0')) return null;
  const parts = [];
  for (const seg of p.replace(/\\/g, '/').split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return '/' + parts.join('/');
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
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' } });

// Admin (sudah login) menyimpan isi invoice, dapat kode 8 huruf.
// Kode diturunkan dari isi invoice (SHA-256), jadi invoice yang sama selalu dapat link yang sama
// dan tidak ada data ganda. Kode tidak bisa ditebak tanpa mengetahui isi invoicenya.
async function createShortLink(request, url, env) {
  if (request.method !== 'POST') return plain('Gunakan POST.', 405);
  // Tolak permintaan lintas situs yang menumpang login admin di browser (CSRF)
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return plain('Asal permintaan tidak diizinkan.', 403);
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') return plain('Asal permintaan tidak diizinkan.', 403);
  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  if (!contentType.startsWith('application/json')) return plain('Content-Type harus application/json.', 415);
  if (!env.TAGIHAN) return plain('Penyimpanan link pendek (KV TAGIHAN) belum terpasang.', 503);

  const len = Number(request.headers.get('Content-Length') || 0);
  if (len > MAX_BODY_BYTES) return plain('Data invoice terlalu besar.', 413);

  let raw = '';
  try { raw = await request.text(); } catch { return plain('Gagal membaca data.', 400); }
  if (raw.length > MAX_BODY_BYTES) return plain('Data invoice terlalu besar.', 413);

  let d = '';
  try { d = String(JSON.parse(raw)?.d || ''); } catch { /* body bukan JSON */ }
  // Isi harus berupa data invoice yang sah (base64url berisi JSON dengan daftar item), maks ~6 KB
  if (!/^[A-Za-z0-9_-]{16,8000}$/.test(d) || !isInvoice(d)) return plain('Data invoice tidak valid.', 400);

  const id = await shortId(d);
  const existing = await env.TAGIHAN.get(id);
  if (existing && existing !== d) return plain('Kode link bentrok. Ubah catatan sedikit lalu coba lagi.', 409);
  if (!existing) await env.TAGIHAN.put(id, d, { expirationTtl: SHORT_TTL_SECONDS });
  return new Response(JSON.stringify({ id, url: `${url.origin}/t/${id}` }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' },
  });
}

async function openShortLink(id, url, env) {
  if (!env.TAGIHAN) return plain('Link invoice sedang tidak tersedia. Hubungi ajemedia lewat WhatsApp.', 503);
  const d = await env.TAGIHAN.get(id);
  if (!d) return plain('Link invoice tidak ditemukan. Minta link baru ke ajemedia lewat WhatsApp.', 404);
  return new Response(null, {
    status: 302,
    headers: { Location: `${url.origin}/tagihan/#d=${d}`, 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  });
}

function isInvoice(d) {
  try {
    const bin = atob(d.replace(/-/g, '+').replace(/_/g, '/'));
    const v = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    return (
      Boolean(v) &&
      typeof v === 'object' &&
      Array.isArray(v.items) &&
      v.items.length > 0 &&
      v.items.length <= 50 &&
      v.items.every((it) => Boolean(it) && typeof it === 'object')
    );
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
