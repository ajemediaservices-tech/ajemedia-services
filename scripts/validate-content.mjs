// Validasi keamanan & konsistensi konten sebelum build (tanpa dependensi eksternal).
// Menangkap typo dari edit CMS (Sveltia/Tina), gambar hilang, link berbahaya, dan HTML/script mentah di Markdown.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'content');
const PUBLIC = path.join(ROOT, 'public');

const errors = [];
const warnings = [];

const err = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

function walk(dir, ext) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

function readJson(rel) {
  const full = path.join(CONTENT, rel);
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (e) {
    err(`JSON rusak di content/${rel}: ${e.message}`);
    return null;
  }
}

function isSafeUrl(u) {
  if (!u || !String(u).trim()) return true;
  const s = String(u).trim();
  if (s.startsWith('#')) return true;
  if (s.startsWith('/') && !s.startsWith('//')) return true;
  try {
    const parsed = new URL(s);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function checkLocalAsset(assetPath, ctx) {
  if (!assetPath) return;
  const s = String(assetPath).trim();
  if (!s) return;
  if (!s.startsWith('/')) {
    if (!isSafeUrl(s)) err(`${ctx}: alamat gambar tidak aman (${s})`);
    return;
  }
  const disk = path.join(PUBLIC, s.replace(/^\/+/, ''));
  if (!fs.existsSync(disk)) err(`${ctx}: file gambar tidak ditemukan di public${s}`);
}

function checkSafeUrl(u, ctx) {
  if (!isSafeUrl(u)) err(`${ctx}: URL tidak aman atau tidak valid (${u})`);
}

function priceFromLabel(label) {
  const m = String(label || '').replace(/\s/g, '').match(/(?:Rp)?([\d.,]+)(rb|jt)?/i);
  if (!m) return 0;
  const n = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  if (Number.isNaN(n)) return 0;
  const u = m[2]?.toLowerCase();
  return Math.round(u === 'jt' ? n * 1e6 : u === 'rb' ? n * 1e3 : n);
}

// 1. Cek semua file JSON bisa di-parse
for (const file of walk(CONTENT, '.json')) {
  const rel = path.relative(CONTENT, file);
  readJson(rel);
}

const pricing = readJson('pricing.json');
const hosting = readJson('hosting.json');
const promo = readJson('promo.json');
const gallery = readJson('gallery.json');
const settings = readJson('settings.json');
const en = readJson('en.json');
const mc = readJson('demo/mc.json');

const rateNames = new Set((pricing?.rates || []).map((r) => r.name));
const planNames = new Set((pricing?.plans || []).map((p) => p.name));
const domainExts = new Set((hosting?.domains || []).map((d) => d.ext));
const sharedNames = new Set((hosting?.shared || []).map((h) => h.name));

// 2. Validasi pricing.json & siapOnline
if (pricing) {
  for (const r of pricing.rates || []) {
    checkSafeUrl(r.demo, `pricing.json rates "${r.name}" demo`);
  }
  for (const item of pricing.siapOnline?.items || []) {
    if (!rateNames.has(item.rate)) err(`pricing.json siapOnline "${item.name}": rate "${item.rate}" tidak ada di rates`);
    if (!domainExts.has(item.domain)) err(`pricing.json siapOnline "${item.name}": domain "${item.domain}" tidak ada di hosting.json`);
    if (!sharedNames.has(item.hosting)) err(`pricing.json siapOnline "${item.name}": hosting "${item.hosting}" tidak ada di hosting.json`);
    const r = (pricing.rates || []).find((x) => x.name === item.rate);
    const d = (hosting?.domains || []).find((x) => x.ext === item.domain);
    const h = (hosting?.shared || []).find((x) => x.name === item.hosting);
    if (r && d && h) {
      const jasa = priceFromLabel(r.price);
      const hostYear = h.price * 12;
      const normal = jasa + d.price + hostYear;
      if (item.price >= normal) err(`pricing.json siapOnline "${item.name}": harga (${item.price}) tidak lebih murah dari harga normal (${normal})`);
      if (item.price - d.price - hostYear < jasa * 0.7) {
        warn(`pricing.json siapOnline "${item.name}": sisa jasa di bawah 70% harga paket (${jasa})`);
      }
    }
  }
}

// 3. Validasi promo.json
if (promo) {
  const isIsoDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d || ''));
  for (const key of ['discount', 'referral']) {
    const block = promo[key];
    if (!block) continue;
    if (!isIsoDate(block.start) || !isIsoDate(block.end)) {
      err(`promo.json ${key}: format tanggal harus YYYY-MM-DD`);
    } else if (block.start > block.end) {
      err(`promo.json ${key}: tanggal mulai (${block.start}) lebih besar dari berakhir (${block.end})`);
    }
  }
  for (const pkg of promo.discount?.packages || []) {
    if (!rateNames.has(pkg)) err(`promo.json discount.packages: "${pkg}" tidak ada di pricing.json rates`);
  }
}

// 4. Validasi gallery.json, en.json, dan demo/mc.json
if (gallery) {
  for (const item of gallery.items || []) {
    checkLocalAsset(item.image, `gallery.json "${item.title}"`);
    checkSafeUrl(item.url, `gallery.json "${item.title}"`);
  }
}

if (en) {
  checkLocalAsset(en.caseStudy?.image, 'en.json caseStudy');
  checkSafeUrl(en.caseStudy?.url, 'en.json caseStudy');
  for (const w of en.work || []) {
    checkLocalAsset(w.image, `en.json work "${w.title}"`);
    checkSafeUrl(w.url, `en.json work "${w.title}"`);
  }
}

if (mc) {
  checkLocalAsset(mc.photo, 'demo/mc.json photo');
  for (const t of mc.testimonials || []) {
    checkLocalAsset(t?.photo, `demo/mc.json testimonial "${t?.client || t?.event || '?'}"`);
    checkSafeUrl(t?.video, `demo/mc.json testimonial video "${t?.client || t?.event || '?'}"`);
  }
}

// 5. Peringatan konfigurasi analitik ganda
if (settings?.gtmId && settings?.googleTagId) {
  warn('settings.json: gtmId dan googleTagId aktif bersamaan. Pastikan tag GA4 tidak terpasang ganda di kedua container.');
}
if (settings?.gtmId && settings?.gaId) {
  warn('settings.json: gtmId dan gaId aktif bersamaan. Pastikan GA4 tidak tercatat dua kali.');
}

// 6. Validasi semua Markdown (keamanan HTML + referensi frontmatter layanan)
const articleSlugs = new Set(walk(path.join(CONTENT, 'articles'), '.md').map((f) => path.basename(f, '.md')));
const DANGEROUS_MD = [
  { re: /<script\b/i, label: 'tag <script>' },
  { re: /<iframe\b/i, label: 'tag <iframe>' },
  { re: /\son[a-z]+\s*=/i, label: 'atribut event HTML (on*=)' },
  { re: /javascript\s*:/i, label: 'protokol javascript:' },
];

function parseSimpleFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*\[(.*)\]\s*$/);
    if (kv) {
      out[kv[1]] = kv[2]
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    }
  }
  return out;
}

for (const file of walk(CONTENT, '.md')) {
  const rel = path.relative(ROOT, file);
  const raw = fs.readFileSync(file, 'utf8');
  for (const rule of DANGEROUS_MD) {
    if (rule.re.test(raw)) err(`${rel}: ditemukan konten berbahaya (${rule.label})`);
  }
  if (rel.startsWith(path.join('content', 'layanan') + path.sep)) {
    const fm = parseSimpleFrontmatter(raw);
    for (const r of fm.rates || []) {
      if (!rateNames.has(r)) err(`${rel}: rate "${r}" tidak ada di content/pricing.json`);
    }
    for (const p of fm.plans || []) {
      if (!planNames.has(p)) err(`${rel}: plan "${p}" tidak ada di content/pricing.json`);
    }
    for (const slug of fm.related || []) {
      if (!articleSlugs.has(slug)) err(`${rel}: artikel terkait "${slug}" tidak ditemukan di content/articles/`);
    }
  }
}

for (const w of warnings) console.warn(`[validate] PERINGATAN: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`[validate] GAGAL: ${e}`);
  process.exit(1);
}
console.log(`[validate] OK (${walk(CONTENT, '.json').length} JSON, ${walk(CONTENT, '.md').length} Markdown diperiksa).`);
