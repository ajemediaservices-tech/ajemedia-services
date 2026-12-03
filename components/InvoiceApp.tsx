'use client';

import { useEffect, useMemo, useState } from 'react';
import invoiceSettings from '@/content/invoice.json';
import { RocketMark } from './Rocket';
import { SITE_URL, WA_NUMBER, rates } from '@/lib/data';
import { cut, discountPromo, isValidReferral, referralPromo } from '@/lib/promo';
import { decodeShare, encodeShare, waDigits } from '@/lib/share';

/*
  Invoice online tanpa server:
  - Mode buat: form + pratinjau, draft disimpan di browser ini.
  - "Salin link" memberi link pendek /t/<kode>: isi invoice disimpan di Cloudflare KV lewat /api/tagihan (khusus admin).
    Kalau penyimpanan gagal, dipakai link panjang yang isinya ada di bagian # pada URL.
  - Mode lihat (buka link): klien hanya melihat invoice, bisa cetak / simpan PDF.
  - Rekening SELALU dari pengaturan admin (content/invoice.json), tidak pernah dari link,
    supaya link tidak bisa dipalsukan untuk mengarahkan pembayaran ke rekening lain.
*/

type Item = { desc: string; qty: number; price: number };
type Stage = 'DP 50%' | 'Pelunasan' | 'Pembayaran penuh' | 'Lunas';
type Inv = {
  no: string; date: string; due: string;
  client: string; clientWa: string; clientInfo: string;
  items: Item[]; discount: number; discountLabel?: string; stage: Stage; paidBefore: number; notes: string;
};

const STAGES: Stage[] = ['DP 50%', 'Pelunasan', 'Pembayaran penuh', 'Lunas'];
const DRAFT_KEY = 'ajemedia-invoice-draft';
const rp = (n: number) => 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
const today = () => new Date().toISOString().slice(0, 10);
const addDays = (iso: string, d: number) => { const t = new Date(iso); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10); };
const fmtDate = (iso: string) => (iso ? new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-');
const hasPlaceholder = (s: string) => /\[.*\]/.test(s);

function fresh(): Inv {
  const d = today();
  return {
    no: `${invoiceSettings.prefix || 'INV'}-${d.replace(/-/g, '')}-01`,
    date: d, due: addDays(d, 3),
    client: '', clientWa: '', clientInfo: '',
    items: [{ desc: '', qty: 1, price: 0 }],
    discount: 0, stage: 'DP 50%', paidBefore: 0, notes: '',
  };
}

const encode = (inv: Inv) => encodeShare(inv);
function decode(s: string): Inv | null {
  const v = decodeShare<Partial<Inv>>(s);
  return v && Array.isArray(v.items) ? { ...fresh(), ...v } : null;
}

function totals(inv: Inv) {
  const subtotal = inv.items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.price) || 0), 0);
  const total = Math.max(0, subtotal - (Number(inv.discount) || 0));
  const due =
    inv.stage === 'DP 50%' ? total * 0.5
      : inv.stage === 'Pelunasan' ? Math.max(0, total - (Number(inv.paidBefore) || 0))
        : inv.stage === 'Pembayaran penuh' ? total : 0;
  return { subtotal, total, due };
}

const waNumber = waDigits;

/* Dokumen invoice: dipakai di pratinjau, mode lihat, dan saat dicetak */
function InvoiceDoc({ inv }: { inv: Inv }) {
  const { subtotal, total, due } = totals(inv);
  const bankMissing = [invoiceSettings.bankName, invoiceSettings.accountNumber, invoiceSettings.accountName].some(hasPlaceholder);
  return (
    <article className="inv-doc" aria-label={`Invoice ${inv.no}`}>
      <header className="inv-head">
        <div className="inv-brand">
          <span className="inv-mark"><RocketMark size={30} /></span>
          <div><strong>ajemedia services</strong><span>ajemediaservices.com</span></div>
        </div>
        <div className="inv-title">
          <h2>INVOICE</h2>
          <span>{inv.no}</span>
          {inv.stage === 'Lunas' && <span className="inv-paid">LUNAS</span>}
        </div>
      </header>

      <div className="inv-meta">
        <div>
          <span className="inv-label">Ditagihkan kepada</span>
          <strong>{inv.client || '[Nama klien]'}</strong>
          {inv.clientInfo && <span className="inv-pre">{inv.clientInfo}</span>}
          {inv.clientWa && <span>WA {inv.clientWa}</span>}
        </div>
        <dl>
          <div><dt>Tanggal</dt><dd>{fmtDate(inv.date)}</dd></div>
          <div><dt>Jatuh tempo</dt><dd>{fmtDate(inv.due)}</dd></div>
          <div><dt>Tahap</dt><dd>{inv.stage}</dd></div>
        </dl>
      </div>

      <table className="inv-table">
        <thead><tr><th scope="col">Deskripsi</th><th scope="col">Qty</th><th scope="col">Harga</th><th scope="col">Jumlah</th></tr></thead>
        <tbody>
          {inv.items.map((it, i) => (
            <tr key={i}>
              <td>{it.desc || '-'}</td><td>{it.qty}</td><td>{rp(it.price)}</td><td>{rp(it.qty * it.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="inv-sum">
        <div><span>Subtotal</span><span>{rp(subtotal)}</span></div>
        {inv.discount > 0 && <div><span>{inv.discountLabel ? `Diskon (${inv.discountLabel})` : 'Diskon'}</span><span>-{rp(inv.discount)}</span></div>}
        <div className="inv-total"><span>Total proyek</span><span>{rp(total)}</span></div>
        {inv.stage === 'Pelunasan' && inv.paidBefore > 0 && <div><span>Sudah dibayar</span><span>-{rp(inv.paidBefore)}</span></div>}
        {inv.stage !== 'Lunas' && <div className="inv-due"><span>Tagihan {inv.stage === 'DP 50%' ? 'DP 50%' : 'saat ini'}</span><span>{rp(due)}</span></div>}
      </div>

      {inv.stage !== 'Lunas' && (
        <div className="inv-pay">
          <span className="inv-label">Pembayaran</span>
          {bankMissing ? (
            <p>Info rekening akan dikirim lewat WhatsApp resmi ajemedia.</p>
          ) : (
            <p><strong>{invoiceSettings.bankName}</strong> · {invoiceSettings.accountNumber} · a.n. {invoiceSettings.accountName}</p>
          )}
          {invoiceSettings.paymentNote && <p className="inv-small">{invoiceSettings.paymentNote}</p>}
        </div>
      )}
      {inv.notes && <p className="inv-notes"><span className="inv-label">Catatan</span>{inv.notes}</p>}
      {invoiceSettings.terms && <p className="inv-small inv-terms">{invoiceSettings.terms}</p>}
    </article>
  );
}

/*
  Dua pintu untuk satu komponen:
  - area "admin" (/invoice/, dikunci password di worker.js): membuat & mengedit invoice.
  - area "client" (/tagihan/, publik): klien hanya bisa melihat & mencetak invoice dari link #d=.
*/
export default function InvoiceApp({ area = 'admin' }: { area?: 'admin' | 'client' }) {
  const [mode, setMode] = useState<'loading' | 'edit' | 'view' | 'bad'>('loading');
  const [inv, setInv] = useState<Inv>(fresh);
  const [msg, setMsg] = useState('');

  // Kalau link invoice lain dibuka di tab yang sama (hanya bagian # berubah), muat ulang isinya
  useEffect(() => {
    const onHash = () => window.location.reload();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const h = window.location.hash;
    // Link lihat yang terbuka di halaman admin dipindah ke halaman klien
    if (area === 'admin' && h.startsWith('#d=')) { window.location.replace(`/tagihan/${h}`); return; }
    if (area === 'client') {
      const v = h.startsWith('#d=') ? decode(h.slice(3)) : null;
      if (v) { setInv(v); setMode('view'); } else setMode('bad');
      return;
    }
    if (h.startsWith('#d=')) {
      const v = decode(h.slice(3));
      if (v) { setInv(v); setMode('view'); } else setMode('bad');
      return;
    }
    // Dari halaman brief (#b=...): isi klien & paket otomatis, lalu bersihkan URL
    if (h.startsWith('#b=')) {
      const v = decodeShare<Partial<Inv>>(h.slice(3));
      if (v) {
        setInv({ ...fresh(), ...v, items: Array.isArray(v.items) && v.items.length ? v.items : fresh().items });
        window.history.replaceState(null, '', window.location.pathname);
        setMode('edit');
        setMsg('Data klien dan paket diisi dari brief. Cek harga sebelum mengirim.');
        return;
      }
    }
    try { const raw = localStorage.getItem(DRAFT_KEY); if (raw) setInv({ ...fresh(), ...JSON.parse(raw) }); } catch { /* storage tidak tersedia */ }
    setMode('edit');
  }, [area]);

  useEffect(() => {
    if (mode !== 'edit') return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(inv)); } catch { /* abaikan */ }
  }, [inv, mode]);

  const longLink = useMemo(() => `${SITE_URL}/tagihan/#d=${encode(inv)}`, [inv]);
  // Link pendek (/t/<kode>) dibuat otomatis 1 detik setelah admin berhenti mengetik.
  // Kalau gagal (misal penyimpanan belum siap), link panjang tetap bisa dipakai.
  const [short, setShort] = useState<{ d: string; url: string } | null>(null);
  const [shortState, setShortState] = useState<'idle' | 'busy' | 'failed'>('idle');
  const payload = useMemo(() => encode(inv), [inv]);
  useEffect(() => {
    if (mode !== 'edit') return;
    setShortState('busy');
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/tagihan', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ d: payload }), signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(String(res.status));
        const j = await res.json();
        setShort({ d: payload, url: j.url });
        setShortState('idle');
      } catch (e) {
        if (!ctrl.signal.aborted) setShortState('failed');
      }
    }, 1000);
    return () => { ctrl.abort(); window.clearTimeout(t); };
  }, [payload, mode]);
  const shortReady = short?.d === payload;
  const link = shortReady ? short!.url : longLink;
  const linkPending = !shortReady && shortState === 'busy';
  const bankMissing = [invoiceSettings.bankName, invoiceSettings.accountNumber, invoiceSettings.accountName].some(hasPlaceholder);
  const set = <K extends keyof Inv>(k: K, v: Inv[K]) => setInv((p) => ({ ...p, [k]: v }));
  // Promo dihitung dari baris paket website saja (nama paket di rate card), bukan domain, hosting, atau layanan bulanan.
  // Menerapkan promo baru selalu mengganti promo lama, karena diskon dan referral tidak bisa digabung.
  const [promoMsg, setPromoMsg] = useState('');
  const [refCode, setRefCode] = useState('');
  function applyPromo(percent: number, label: string, onlyPackages: string[] | null) {
    const names = onlyPackages ?? rates.map((r) => r.name);
    const hit = (it: Item) => names.some((n) => it.desc.toLowerCase().includes(n.toLowerCase()));
    const base = inv.items.filter(hit).reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.price) || 0), 0);
    // Label menyebut paket yang benar-benar ada di invoice, misalnya "Diskon 20% Landing Page"
    const matched = names.filter((n) => inv.items.some((it) => it.desc.toLowerCase().includes(n.toLowerCase())));
    if (onlyPackages) label = `${label} ${matched.join(' & ')}`;
    if (!base) {
      setPromoMsg(`Tidak ada item yang namanya memuat paket ${names.join(' / ')}. Tulis nama paket di keterangan item, atau isi diskon manual.`);
      return;
    }
    setInv((p) => ({ ...p, discount: cut(base, percent), discountLabel: label }));
    setPromoMsg(`${label}: potongan ${rp(cut(base, percent))} dari ${rp(base)}.`);
  }

  const setItem = (i: number, patch: Partial<Item>) => setInv((p) => ({ ...p, items: p.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) }));
  const flash = (t: string) => { setMsg(t); window.setTimeout(() => setMsg(''), 3000); };
  const num = (v: string) => Number(v.replace(/\D/g, '')) || 0;

  async function copyLink() {
    try { await navigator.clipboard.writeText(link); flash('Link invoice disalin.'); }
    catch { flash('Gagal menyalin otomatis. Salin link dari kotak di bawah.'); }
  }
  const { due, total } = totals(inv);
  const waText = encodeURIComponent(
    `Halo ${inv.client || ''}, berikut invoice ${inv.no} dari ajemedia services.\n` +
    (inv.stage === 'Lunas' ? `Status: LUNAS. Terima kasih!\n` : `Tagihan ${inv.stage}: ${rp(due)} (total proyek ${rp(total)}), jatuh tempo ${fmtDate(inv.due)}.\n`) +
    `Lihat & unduh invoice: ${link}`,
  );

  if (mode === 'loading') return <p className="muted" role="status">Memuat invoice...</p>;
  if (mode === 'bad') {
    return (
      <div className="inv-empty" role="alert">
        <h1 className="sub-title">Link invoice tidak valid</h1>
        <p className="muted">Link mungkin terpotong saat disalin. Minta link baru ke ajemedia lewat WhatsApp.</p>
      </div>
    );
  }

  if (mode === 'view') {
    return (
      <div className="inv-view">
        <div className="inv-actions no-print">
          <button type="button" className="btn-primary" onClick={() => window.print()}>Cetak / Simpan PDF</button>
          {WA_NUMBER && (
            <a className="btn-outline" href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo ajemedia, saya mau konfirmasi invoice ${inv.no}.`)}`} target="_blank" rel="noopener noreferrer">
              Konfirmasi lewat WhatsApp
            </a>
          )}
        </div>
        <InvoiceDoc inv={inv} />
      </div>
    );
  }

  return (
    <div className="inv-builder">
      <div className="inv-form no-print">
        <h1 className="sub-title">Buat invoice</h1>
        <p className="muted small">Draft tersimpan otomatis di browser ini. Halaman ini tidak muncul di Google.</p>
        {bankMissing && (
          <p className="inv-warn" role="note">Rekening belum diisi. Isi di Admin, menu <strong>Pengaturan Invoice</strong>, supaya muncul di invoice.</p>
        )}

        <fieldset>
          <legend>Info invoice</legend>
          <label>Nomor invoice<input value={inv.no} onChange={(e) => set('no', e.target.value)} /></label>
          <div className="inv-row">
            <label>Tanggal<input type="date" value={inv.date} onChange={(e) => set('date', e.target.value)} /></label>
            <label>Jatuh tempo<input type="date" value={inv.due} onChange={(e) => set('due', e.target.value)} /></label>
          </div>
          <label>Tahap pembayaran
            <select value={inv.stage} onChange={(e) => set('stage', e.target.value as Stage)}>
              {STAGES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          {inv.stage === 'Pelunasan' && (
            <label>Sudah dibayar sebelumnya (Rp)
              <input inputMode="numeric" value={inv.paidBefore ? inv.paidBefore.toLocaleString('id-ID') : ''} placeholder={String(total * 0.5)} onChange={(e) => set('paidBefore', num(e.target.value))} />
            </label>
          )}
        </fieldset>

        <fieldset>
          <legend>Klien</legend>
          <label>Nama klien / usaha<input value={inv.client} onChange={(e) => set('client', e.target.value)} placeholder="Contoh: Toko Kue Bunda" /></label>
          <label>WhatsApp klien<input inputMode="tel" value={inv.clientWa} onChange={(e) => set('clientWa', e.target.value)} placeholder="0812..." /></label>
          <label>Alamat / info lain (opsional)<textarea rows={2} value={inv.clientInfo} onChange={(e) => set('clientInfo', e.target.value)} /></label>
        </fieldset>

        <fieldset>
          <legend>Rincian</legend>
          {inv.items.map((it, i) => (
            <div key={i} className="inv-item">
              <label className="inv-item-desc">Deskripsi item {i + 1}<input value={it.desc} onChange={(e) => setItem(i, { desc: e.target.value })} placeholder="Contoh: Website Company Profile" /></label>
              <label className="inv-item-qty">Qty<input inputMode="numeric" value={it.qty || ''} onChange={(e) => setItem(i, { qty: num(e.target.value) })} /></label>
              <label className="inv-item-price">Harga (Rp)<input inputMode="numeric" value={it.price ? it.price.toLocaleString('id-ID') : ''} onChange={(e) => setItem(i, { price: num(e.target.value) })} /></label>
              {inv.items.length > 1 && (
                <button type="button" className="inv-remove" aria-label={`Hapus item ${i + 1}`} onClick={() => set('items', inv.items.filter((_, j) => j !== i))}>×</button>
              )}
            </div>
          ))}
          <button type="button" className="btn-outline inv-add" onClick={() => set('items', [...inv.items, { desc: '', qty: 1, price: 0 }])}>+ Tambah item</button>
          <div className="inv-promo" role="group" aria-label="Terapkan promo">
            <span className="inv-promo-label">Promo (pilih salah satu)</span>
            {discountPromo && (
              <button type="button" className="chip" onClick={() => applyPromo(discountPromo!.percent, discountPromo!.title, discountPromo!.packages)}>
                {discountPromo.title}
              </button>
            )}
            {referralPromo && (
              <span className="inv-promo-ref">
                <input aria-label="Kode referral klien" placeholder="Kode referral" value={refCode} onChange={(e) => setRefCode(e.target.value.toUpperCase().slice(0, 24))} />
                <button type="button" className="chip" disabled={!isValidReferral(refCode)} title={refCode.trim() && !isValidReferral(refCode) ? 'Kode tidak berlaku' : undefined} onClick={() => applyPromo(referralPromo!.percent, `Referral ${refCode.trim()}`, null)}>
                  {referralPromo.title}
                </button>
              </span>
            )}
            {inv.discount > 0 && <button type="button" className="chip" onClick={() => setInv((p) => ({ ...p, discount: 0, discountLabel: '' }))}>Hapus diskon</button>}
            {refCode.trim() && !isValidReferral(refCode) && <span className="inv-promo-bad" role="alert">Kode {refCode.trim()} tidak berlaku.</span>}
          </div>
          {promoMsg && <p className="bf-hint" role="status">{promoMsg}</p>}
          <label>Diskon (Rp)<input inputMode="numeric" value={inv.discount ? inv.discount.toLocaleString('id-ID') : ''} onChange={(e) => set('discount', num(e.target.value))} /></label>
          <label>Keterangan diskon (opsional)<input value={inv.discountLabel ?? ''} placeholder="Contoh: Diskon 20% Landing Page" onChange={(e) => setInv((p) => ({ ...p, discountLabel: e.target.value }))} /></label>
          <label>Catatan (opsional)<textarea rows={2} value={inv.notes} onChange={(e) => set('notes', e.target.value)} /></label>
        </fieldset>

        <div className="inv-actions">
          <button type="button" className="btn-primary" onClick={copyLink} disabled={linkPending}>Salin link invoice</button>
          {inv.clientWa && !linkPending ? (
            <a className="btn-outline" href={`https://wa.me/${waNumber(inv.clientWa)}?text=${waText}`} target="_blank" rel="noopener noreferrer">Kirim ke WhatsApp klien</a>
          ) : (
            <button type="button" className="btn-outline" disabled title={inv.clientWa ? 'Menyiapkan link pendek' : 'Isi WhatsApp klien dulu'}>Kirim ke WhatsApp klien</button>
          )}
          <button type="button" className="btn-outline" onClick={() => window.print()}>Cetak / Simpan PDF</button>
          <button type="button" className="inv-reset" onClick={() => { setInv(fresh()); flash('Form dikosongkan untuk invoice baru.'); }}>Invoice baru</button>
        </div>
        <p className="inv-msg" role="status" aria-live="polite">{msg}</p>
        <label className="inv-link">Link invoice<input readOnly value={linkPending ? 'Menyiapkan link pendek...' : link} onFocus={(e) => e.currentTarget.select()} /></label>
        {shortState === 'failed' && !shortReady && (
          <p className="bf-hint" role="note">Link pendek gagal dibuat, jadi dipakai link panjang (tetap bisa dibuka klien).</p>
        )}
      </div>

      <div className="inv-preview">
        <p className="inv-label no-print">Pratinjau</p>
        <InvoiceDoc inv={inv} />
      </div>
    </div>
  );
}
