// Mengemas data (brief / invoice) ke bagian # URL dan sebaliknya.
// Bagian # tidak pernah dikirim ke server mana pun: datanya hanya ada di link itu sendiri.

export function encodeShare(data: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeShare<T>(s: string): T | null {
  try {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))) as T;
  } catch {
    return null;
  }
}

/** "Rp990rb" -> 990000, "Rp1,49jt" -> 1490000, "500rb" -> 500000. Tidak terbaca -> 0. */
export function priceFromLabel(label: string): number {
  const m = label.replace(/\s/g, '').match(/(?:Rp)?([\d.,]+)(rb|jt)?/i);
  if (!m) return 0;
  const n = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  if (Number.isNaN(n)) return 0;
  const u = m[2]?.toLowerCase();
  return Math.round(u === 'jt' ? n * 1e6 : u === 'rb' ? n * 1e3 : n);
}

/** 0812-xxx / +62 812 -> 62812xxx */
export function waDigits(raw: string): string {
  const d = raw.replace(/\D/g, '');
  return d.startsWith('0') ? '62' + d.slice(1) : d;
}

/** Hanya mengizinkan URL http(s), path relatif (/...), atau anchor (#...), menolak javascript:/data:. */
export function safeUrl(raw?: string | null): string {
  const s = (raw ?? '').trim();
  if (!s) return '';
  if (s.startsWith('#')) return s;
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  try {
    const u = new URL(s);
    if (u.protocol === 'https:' || u.protocol === 'http:') return s;
  } catch { /* URL tidak valid */ }
  return '';
}

/** Serialisasi JSON-LD aman untuk dimasukkan ke <script type="application/ld+json"> (cegah penutupan </script>). */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
