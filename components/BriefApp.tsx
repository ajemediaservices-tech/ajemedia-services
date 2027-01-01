'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { rates, plans, SITE_URL, WA_NUMBER } from '@/lib/data';
import { decodeShare, encodeShare, priceFromLabel, waDigits } from '@/lib/share';

/*
  Brief proyek tanpa server:
  1. Klien mengisi 4 langkah (draft tersimpan di browser ini).
  2. "Kirim ke WhatsApp" membuka chat ke ajemedia berisi ringkasan + link brief lengkap (isi di bagian # link).
  3. Tim membuka link itu (mode lihat): baca brief, buat invoice terisi otomatis, dan konfirmasi jadwal Zoom ke klien.
*/

type Brief = {
  business: string; field: string; city: string; about: string; products: string; audience: string; edge: string;
  links: string; pic: string; wa: string; email: string;
  goal: string; action: string; pkg: string; pages: string[]; features: string[];
  assets: string[]; copy: string; drive: string; refs: string; mood: string[]; avoid: string;
  hasDomain: string; domain: string; deadline: string; extras: string[];
  zoomDate: string; zoomTime: string; notes: string; agree: boolean;
};

const DRAFT_KEY = 'ajemedia-brief-draft';
const GOALS = ['Calon pelanggan langsung chat WhatsApp', 'Terlihat profesional & dipercaya', 'Menampilkan katalog produk', 'Halaman tujuan iklan', 'Pendaftaran (kelas, acara, reservasi)', 'Portofolio / personal branding', 'Lainnya'];
const PAGES = ['Beranda', 'Tentang kami', 'Layanan / produk', 'Galeri / portofolio', 'Harga / paket', 'Testimoni', 'FAQ', 'Artikel / blog', 'Kontak & lokasi'];
const FEATURES = ['Tombol WhatsApp', 'Form kontak / pendaftaran', 'Peta Google Maps', 'Katalog produk', 'Pesan dari katalog via WhatsApp', 'Dua bahasa (ID & EN)'];
const ASSETS = ['Logo', 'Foto usaha / produk', 'Teks profil', 'Daftar produk & harga', 'Testimoni pelanggan asli'];
const COPY = ['Saya siapkan sendiri', 'Saya kirim poin-poin, ajemedia merapikan', 'Ajemedia menulis dari wawancara'];
const MOODS = ['Elegan & mewah', 'Ramah & hangat', 'Modern & bersih', 'Ceria & berwarna', 'Profesional & serius', 'Natural & tradisional'];
const DOMAIN = ['Sudah punya', 'Belum, minta dibantu'];
const ZOOM_TIMES = ['09.00', '10.00', '13.00', '15.00', '16.00', '19.00', '20.00'];
const STEPS = ['Bisnis', 'Tujuan & paket', 'Konten & desain', 'Domain & jadwal', 'Cek & kirim'];

const PKG_OPTIONS = [...rates.map((r) => `${r.name} (mulai ${r.price})`), 'Belum yakin, minta disarankan'];
const EXTRA_OPTIONS = plans.map((p) => `${p.name} (${p.price})`);

function empty(): Brief {
  return {
    business: '', field: '', city: '', about: '', products: '', audience: '', edge: '', links: '', pic: '', wa: '', email: '',
    goal: '', action: '', pkg: '', pages: [], features: ['Tombol WhatsApp'], assets: [], copy: '', drive: '', refs: '', mood: [], avoid: '',
    hasDomain: '', domain: '', deadline: '', extras: [], zoomDate: '', zoomTime: '', notes: '', agree: false,
  };
}

const fmtDate = (iso: string) => (iso ? new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '-');
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); };

/* Kolom wajib per langkah. Pesan error ditampilkan di bawah kolomnya. */
function validate(step: number, b: Brief): Record<string, string> {
  const e: Record<string, string> = {};
  if (step === 0) {
    if (!b.business.trim()) e.business = 'Isi nama usaha.';
    if (!b.field.trim()) e.field = 'Isi bidang usaha.';
    if (!b.pic.trim()) e.pic = 'Isi nama penanggung jawab.';
    if (waDigits(b.wa).length < 10) e.wa = 'Isi nomor WhatsApp yang aktif.';
  }
  if (step === 1) {
    if (!b.goal) e.goal = 'Pilih satu tujuan utama.';
    if (!b.pkg) e.pkg = 'Pilih paket, atau "Belum yakin".';
  }
  if (step === 3) {
    if (!b.zoomDate) e.zoomDate = 'Pilih tanggal Zoom.';
    if (!b.zoomTime) e.zoomTime = 'Pilih jam Zoom.';
    if (!b.agree) e.agree = 'Centang persetujuan untuk melanjutkan.';
  }
  return e;
}

function summaryText(b: Brief) {
  return [
    `*Brief proyek: ${b.business}*`,
    `Bidang: ${b.field}${b.city ? `, ${b.city}` : ''}`,
    `PIC: ${b.pic} (${b.wa})`,
    `Tujuan: ${b.goal}`,
    `Paket: ${b.pkg}`,
    b.deadline ? `Target online: ${fmtDate(b.deadline)}` : '',
    `Usulan Zoom: ${fmtDate(b.zoomDate)} pukul ${b.zoomTime} WIB`,
  ].filter(Boolean).join('\n');
}

/* ---------- Kontrol form kecil ---------- */
function Field({ label, error, children, hint }: { label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className={`bf-field${error ? ' has-error' : ''}`}>
      <span className="bf-label">{label}</span>
      {children}
      {hint && <span className="bf-hint">{hint}</span>}
      {error && <span className="bf-error" role="alert">{error}</span>}
    </label>
  );
}

function Choice({ legend, options, value, onChange, multi = false, max, error }: {
  legend: string; options: string[]; value: string | string[]; onChange: (v: string | string[]) => void; multi?: boolean; max?: number; error?: string;
}) {
  const selected = (o: string) => (multi ? (value as string[]).includes(o) : value === o);
  const toggle = (o: string) => {
    if (!multi) return onChange(o);
    const arr = value as string[];
    if (arr.includes(o)) return onChange(arr.filter((x) => x !== o));
    if (max && arr.length >= max) return;
    onChange([...arr, o]);
  };
  return (
    <fieldset className={`bf-choice${error ? ' has-error' : ''}`}>
      <legend className="bf-label">{legend}{max ? <span className="bf-hint"> (maks. {max})</span> : null}</legend>
      <div className="chips">
        {options.map((o) => (
          <button key={o} type="button" className={`chip${selected(o) ? ' is-on' : ''}`} aria-pressed={selected(o)} onClick={() => toggle(o)}>
            {o}
          </button>
        ))}
      </div>
      {error && <span className="bf-error" role="alert">{error}</span>}
    </fieldset>
  );
}

/* ---------- Tampilan brief lengkap (ringkasan & mode tim) ---------- */
function BriefSheet({ b }: { b: Brief }) {
  const rows: [string, [string, string][]][] = [
    ['Bisnis', [['Nama usaha', b.business], ['Bidang', b.field], ['Kota & area', b.city], ['Tentang usaha', b.about], ['Produk / layanan utama', b.products], ['Pelanggan utama', b.audience], ['Pembeda dari pesaing', b.edge], ['Link sosmed / Maps', b.links], ['Penanggung jawab', b.pic], ['WhatsApp', b.wa], ['Email', b.email]]],
    ['Tujuan & paket', [['Tujuan utama', b.goal], ['Aksi utama pengunjung', b.action], ['Paket', b.pkg], ['Halaman', b.pages.join(', ')], ['Fitur', b.features.join(', ')]]],
    ['Konten & desain', [['Aset yang sudah ada', b.assets.join(', ')], ['Teks website', b.copy], ['Link folder aset', b.drive], ['Referensi', b.refs], ['Kesan', b.mood.join(', ')], ['Hindari', b.avoid]]],
    ['Domain & jadwal', [['Domain', [b.hasDomain, b.domain].filter(Boolean).join(': ')], ['Target online', b.deadline ? fmtDate(b.deadline) : ''], ['Layanan lanjutan', b.extras.join(', ')], ['Usulan Zoom', b.zoomDate ? `${fmtDate(b.zoomDate)}, ${b.zoomTime} WIB` : ''], ['Catatan', b.notes]]],
  ];
  return (
    <div className="bf-sheet">
      {rows.map(([title, items]) => (
        <section key={title} className="bf-sheet-sec">
          <h3>{title}</h3>
          <dl>
            {items.filter(([, v]) => v && v.trim()).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

/*
  area "form" (/brief/, publik): klien mengisi brief.
  area "team" (/brief/lihat/, dikunci password di worker.js): tim membaca brief & membuat invoice.
*/
export default function BriefApp({ area = 'form' }: { area?: 'form' | 'team' }) {
  const [mode, setMode] = useState<'loading' | 'form' | 'view' | 'bad'>('loading');
  const [b, setB] = useState<Brief>(empty);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState('');
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const onHash = () => window.location.reload();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const str = (v: unknown, max = 1000) => (typeof v === 'string' ? v.slice(0, max) : '');
    const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 30).map((x) => x.slice(0, 120)) : []);
    const sanitize = (raw: unknown): Brief | null => {
      if (!raw || typeof raw !== 'object') return null;
      const v = raw as Partial<Brief>;
      return {
        business: str(v.business, 200), field: str(v.field, 200), city: str(v.city, 150),
        about: str(v.about), products: str(v.products), audience: str(v.audience), edge: str(v.edge),
        links: str(v.links, 500), pic: str(v.pic, 150), wa: str(v.wa, 40), email: str(v.email, 150),
        goal: str(v.goal, 200), action: str(v.action, 300), pkg: str(v.pkg, 200),
        pages: arr(v.pages), features: arr(v.features), assets: arr(v.assets),
        copy: str(v.copy, 200), drive: str(v.drive, 500), refs: str(v.refs),
        mood: arr(v.mood), avoid: str(v.avoid, 500),
        hasDomain: str(v.hasDomain, 60), domain: str(v.domain, 200),
        deadline: /^\d{4}-\d{2}-\d{2}$/.test(str(v.deadline, 10)) ? str(v.deadline, 10) : '',
        extras: arr(v.extras),
        zoomDate: /^\d{4}-\d{2}-\d{2}$/.test(str(v.zoomDate, 10)) ? str(v.zoomDate, 10) : '',
        zoomTime: str(v.zoomTime, 20), notes: str(v.notes), agree: Boolean(v.agree),
      };
    };

    const h = window.location.hash;
    // Link brief lama (/brief/#d=...) dibuka di halaman tim yang dikunci
    if (area === 'form' && h.startsWith('#d=')) { window.location.replace(`/brief/lihat/${h}`); return; }
    if (area === 'team') {
      const raw = h.startsWith('#d=') ? decodeShare<unknown>(h.slice(3)) : null;
      const v = raw && typeof (raw as Partial<Brief>).business === 'string' ? sanitize(raw) : null;
      if (v) { setB(v); setMode('view'); } else setMode('bad');
      return;
    }
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = sanitize(JSON.parse(raw));
        if (parsed) setB(parsed);
      }
    } catch { /* storage tidak tersedia */ }
    setMode('form');
  }, [area]);

  useEffect(() => {
    if (mode !== 'form') return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(b)); } catch { /* abaikan */ }
  }, [b, mode]);

  // Pindah langkah: fokus ke judul langkah supaya pembaca layar & keyboard ikut pindah
  useEffect(() => { if (mode === 'form') headRef.current?.focus(); }, [step, mode]);

  const set = <K extends keyof Brief>(k: K, v: Brief[K]) => { setB((p) => ({ ...p, [k]: v })); setErrors((e) => { const n = { ...e }; delete n[k as string]; return n; }); };
  const link = useMemo(() => `${SITE_URL}/brief/lihat/#d=${encodeShare(b)}`, [b]);
  const flash = (t: string) => { setMsg(t); window.setTimeout(() => setMsg(''), 3000); };

  function next() {
    const e = validate(step, b);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function back() { setErrors({}); setStep((s) => Math.max(0, s - 1)); window.scrollTo({ top: 0, behavior: 'auto' }); }

  const waToAjemedia = WA_NUMBER
    ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo ajemedia, saya sudah mengisi brief proyek.\n\n${summaryText(b)}\n\nBrief lengkap: ${link}`)}`
    : '';

  async function copy(text: string, done: string) {
    try { await navigator.clipboard.writeText(text); flash(done); } catch { flash('Gagal menyalin otomatis. Salin manual dari kotak link.'); }
  }

  if (mode === 'loading') return <p className="muted" role="status">Memuat brief...</p>;
  if (mode === 'bad') {
    return (
      <div className="inv-empty" role="alert">
        <h1 className="sub-title">Link brief tidak valid</h1>
        <p className="muted">Link mungkin terpotong saat disalin. Minta klien mengirim ulang dari halaman brief.</p>
      </div>
    );
  }

  /* ---------- Mode tim: baca brief, buat invoice, konfirmasi Zoom ---------- */
  if (mode === 'view') {
    const rate = rates.find((r) => b.pkg.startsWith(r.name));
    const invoiceData = {
      client: b.business, clientWa: b.wa, clientInfo: [b.pic, b.city].filter(Boolean).join(', '),
      items: [{ desc: rate ? `Website ${rate.name}${b.business ? ` untuk ${b.business}` : ''}` : b.pkg || 'Pembuatan website', qty: 1, price: rate ? priceFromLabel(rate.price) : 0 }],
    };
    const invoiceUrl = `/invoice/#b=${encodeShare(invoiceData)}`;
    const zoomMsg = `Halo ${b.pic || ''}, terima kasih sudah mengisi brief untuk ${b.business}. Kami konfirmasi Zoom ${fmtDate(b.zoomDate)} pukul ${b.zoomTime} WIB ya. Link Zoom: [tempel link di sini]`;
    return (
      <div className="bf-view">
        <p className="eyebrow">Brief proyek (untuk tim ajemedia)</p>
        <h1 className="sub-title">{b.business || 'Tanpa nama'}</h1>
        <p className="sub-lead">{b.pkg} · Zoom {fmtDate(b.zoomDate)}, {b.zoomTime} WIB</p>
        <div className="inv-actions no-print">
          <a className="btn-primary" href={invoiceUrl}>Buat invoice dari brief ini</a>
          {b.wa && (
            <a className="btn-outline" href={`https://wa.me/${waDigits(b.wa)}?text=${encodeURIComponent(zoomMsg)}`} target="_blank" rel="noopener noreferrer">
              Konfirmasi Zoom ke klien
            </a>
          )}
          <button type="button" className="btn-outline" onClick={() => window.print()}>Cetak / Simpan PDF</button>
        </div>
        <p className="bf-hint no-print">Buat meeting Zoom dulu, lalu tempel link-nya di pesan konfirmasi sebelum dikirim.</p>
        <BriefSheet b={b} />
      </div>
    );
  }

  /* ---------- Mode klien: form bertahap ---------- */
  return (
    <div className="bf">
      <p className="eyebrow">Brief proyek website</p>
      <ol className="bf-steps" aria-label="Langkah">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? 'is-current' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
            <span aria-hidden="true">{i + 1}</span> {s}
          </li>
        ))}
      </ol>
      <h1 className="sub-title" tabIndex={-1} ref={headRef}>{STEPS[step]}</h1>

      <div className="bf-body">
        {step === 0 && (
          <>
            <p className="sub-lead">Ceritakan usahamu. Kolom bertanda * wajib, sisanya boleh dikosongkan atau ditulis &quot;bantu sarankan&quot;.</p>
            <div className="bf-grid">
              <Field label="Nama usaha / brand *" error={errors.business}><input value={b.business} onChange={(e) => set('business', e.target.value)} autoComplete="organization" /></Field>
              <Field label="Bidang usaha *" error={errors.field} hint="Contoh: toko kue, klinik gigi, fotografer"><input value={b.field} onChange={(e) => set('field', e.target.value)} /></Field>
              <Field label="Kota & area layanan"><input value={b.city} onChange={(e) => set('city', e.target.value)} /></Field>
              <Field label="Link Instagram / Maps / marketplace"><input value={b.links} onChange={(e) => set('links', e.target.value)} /></Field>
            </div>
            <Field label="Ceritakan usahamu dalam 2 sampai 3 kalimat"><textarea rows={3} value={b.about} onChange={(e) => set('about', e.target.value)} /></Field>
            <div className="bf-grid">
              <Field label="Produk / layanan utama"><textarea rows={2} value={b.products} onChange={(e) => set('products', e.target.value)} /></Field>
              <Field label="Siapa pelanggan utamamu?"><textarea rows={2} value={b.audience} onChange={(e) => set('audience', e.target.value)} /></Field>
            </div>
            <Field label="Apa yang membuatmu beda dari pesaing?"><textarea rows={2} value={b.edge} onChange={(e) => set('edge', e.target.value)} /></Field>
            <div className="bf-grid">
              <Field label="Nama penanggung jawab *" error={errors.pic}><input value={b.pic} onChange={(e) => set('pic', e.target.value)} autoComplete="name" /></Field>
              <Field label="WhatsApp *" error={errors.wa}><input inputMode="tel" value={b.wa} onChange={(e) => set('wa', e.target.value)} autoComplete="tel" placeholder="0812..." /></Field>
              <Field label="Email"><input type="email" value={b.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" /></Field>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <Choice legend="Tujuan utama website *" options={GOALS} value={b.goal} onChange={(v) => set('goal', v as string)} error={errors.goal} />
            <Field label="Setelah membuka website, satu hal apa yang kamu ingin pengunjung lakukan?"><input value={b.action} onChange={(e) => set('action', e.target.value)} /></Field>
            <Choice legend="Paket *" options={PKG_OPTIONS} value={b.pkg} onChange={(v) => set('pkg', v as string)} error={errors.pkg} />
            <p className="bf-hint">Harga belum termasuk hosting dan domain. Detail paket ada di <a href="/#rate-card">rate card</a>.</p>
            <Choice legend="Halaman yang dibutuhkan" options={PAGES} value={b.pages} onChange={(v) => set('pages', v as string[])} multi />
            <Choice legend="Fitur" options={FEATURES} value={b.features} onChange={(v) => set('features', v as string[])} multi />
          </>
        )}

        {step === 2 && (
          <>
            <Choice legend="Aset yang sudah kamu punya" options={ASSETS} value={b.assets} onChange={(v) => set('assets', v as string[])} multi />
            <Choice legend="Teks website" options={COPY} value={b.copy} onChange={(v) => set('copy', v as string)} />
            <Field label="Link folder aset (Google Drive / Dropbox)" hint="Belum ada? Kosongkan, nanti kami kirim folder untuk upload."><input value={b.drive} onChange={(e) => set('drive', e.target.value)} /></Field>
            <Field label="Website referensi yang kamu suka + alasannya" hint="Satu link per baris"><textarea rows={3} value={b.refs} onChange={(e) => set('refs', e.target.value)} /></Field>
            <Choice legend="Kesan yang diinginkan" options={MOODS} value={b.mood} onChange={(v) => set('mood', v as string[])} multi max={3} />
            <Field label="Warna atau gaya yang tidak kamu inginkan"><input value={b.avoid} onChange={(e) => set('avoid', e.target.value)} /></Field>
          </>
        )}

        {step === 3 && (
          <>
            <Choice legend="Domain" options={DOMAIN} value={b.hasDomain} onChange={(v) => set('hasDomain', v as string)} />
            <Field label={b.hasDomain === 'Sudah punya' ? 'Alamat domain' : 'Usulan nama domain (sampai 3 pilihan)'}><input value={b.domain} onChange={(e) => set('domain', e.target.value)} /></Field>
            <Field label="Target website online (opsional)"><input type="date" value={b.deadline} min={tomorrow()} onChange={(e) => set('deadline', e.target.value)} /></Field>
            <Choice legend="Layanan lanjutan yang ingin dibahas (tidak mengikat)" options={EXTRA_OPTIONS} value={b.extras} onChange={(v) => set('extras', v as string[])} multi />
            <div className="bf-zoom">
              <p className="bf-label">Jadwal Zoom konsultasi *</p>
              <p className="bf-hint">Pilih waktu yang kamu inginkan. Kami konfirmasi lewat WhatsApp beserta link Zoom.</p>
              <div className="bf-grid">
                <Field label="Tanggal" error={errors.zoomDate}><input type="date" value={b.zoomDate} min={tomorrow()} onChange={(e) => set('zoomDate', e.target.value)} /></Field>
                <Field label="Jam (WIB)" error={errors.zoomTime}>
                  <select value={b.zoomTime} onChange={(e) => set('zoomTime', e.target.value)}>
                    <option value="">Pilih jam</option>
                    {ZOOM_TIMES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
              </div>
            </div>
            <Field label="Catatan lain"><textarea rows={2} value={b.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
            <label className={`bf-agree${errors.agree ? ' has-error' : ''}`}>
              <input type="checkbox" checked={b.agree} onChange={(e) => set('agree', e.target.checked)} />
              <span>Saya sudah membaca <a href="/ketentuan/" target="_blank" rel="noopener noreferrer">Ketentuan Layanan &amp; Hak Cipta</a>. Pengerjaan dimulai setelah DP 50%, revisi 2 kali sesuai paket.</span>
            </label>
            {errors.agree && <span className="bf-error" role="alert">{errors.agree}</span>}
          </>
        )}

        {step === 4 && (
          <>
            <p className="sub-lead">Cek sekali lagi. Kalau sudah sesuai, kirim ke WhatsApp ajemedia. Kami balas dengan konfirmasi jadwal dan link Zoom.</p>
            <BriefSheet b={b} />
            <div className="inv-actions">
              {waToAjemedia ? (
                <a className="btn-primary" href={waToAjemedia} target="_blank" rel="noopener noreferrer" data-track="brief_submit" onClick={() => setSent(true)}>Kirim brief ke WhatsApp</a>
              ) : (
                <button type="button" className="btn-primary" onClick={() => copy(`${summaryText(b)}\n\nBrief lengkap: ${link}`, 'Ringkasan brief disalin. Kirim ke ajemediaservices@gmail.com.')}>Salin brief</button>
              )}
              <button type="button" className="btn-outline" onClick={() => copy(link, 'Link brief disalin.')}>Salin link brief</button>
            </div>
            <p className="inv-msg" role="status" aria-live="polite">{msg}</p>
            {sent && (
              <div className="bf-next" role="status">
                <strong>Brief terkirim. Langkah berikutnya:</strong>
                <ol>
                  <li>Tim ajemedia membalas di WhatsApp untuk konfirmasi jadwal dan mengirim link Zoom.</li>
                  <li>Zoom konsultasi {fmtDate(b.zoomDate)}, {b.zoomTime} WIB (sekitar 30 menit).</li>
                  <li>Setelah sepakat, kamu menerima invoice DP 50% lewat link.</li>
                </ol>
              </div>
            )}
          </>
        )}
      </div>

      <div className="bf-nav">
        {step > 0 && <button type="button" className="btn-outline" onClick={back}>Kembali</button>}
        {step < STEPS.length - 1 && <button type="button" className="btn-primary" onClick={next}>{step === STEPS.length - 2 ? 'Lihat ringkasan' : 'Lanjut'}</button>}
        {Object.keys(errors).length > 0 && <span className="bf-error" role="alert">Lengkapi kolom yang ditandai dulu.</span>}
      </div>
      <p className="bf-hint">Isian tersimpan otomatis di browser ini, jadi aman kalau halaman tertutup.</p>
    </div>
  );
}
