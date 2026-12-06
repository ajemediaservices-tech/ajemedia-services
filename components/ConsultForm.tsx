'use client';

import { useMemo, useState } from 'react';
import { bantuanJasa, jenisJasa, waLink } from '@/lib/data';

export default function ConsultForm() {
  const [hasWeb, setHasWeb] = useState(false);
  const [jenis, setJenis] = useState('Landing Page');
  const [custom, setCustom] = useState('');
  const [help, setHelp] = useState<Record<string, boolean>>({ 'Local SEO': true });
  const [website, setWebsite] = useState('');

  const summary = useMemo(() => {
    if (hasWeb) {
      const picked = bantuanJasa.filter((b) => help[b.id]).map((b) => b.rec);
      return picked.length ? picked.join(' + ') : 'Pilih minimal satu layanan';
    }
    if (jenis === 'Lainnya') {
      return custom.trim() ? `${custom.trim()} (dibahas lewat Zoom)` : 'Ceritakan kebutuhanmu, kita bahas lewat Zoom';
    }
    return jenisJasa.find((j) => j.id === jenis)?.rec ?? '';
  }, [hasWeb, jenis, custom, help]);

  const message = hasWeb
    ? `Halo ajemedia, saya sudah punya website${website ? ` (${website})` : ''} dan ingin dibantu: ${bantuanJasa.filter((b) => help[b.id]).map((b) => b.id).join(', ') || '-'}. Bisa jadwalkan Zoom?`
    : `Halo ajemedia, saya belum punya website dan butuh: ${jenis === 'Lainnya' ? custom || 'jasa lainnya' : jenis}. Bisa jadwalkan Zoom?`;

  return (
    <section id="mulai" className="consult" aria-labelledby="mulai-title">
      <h2 id="mulai-title" className="consult-title">Mulai konsultasi, ceritakan kebutuhanmu</h2>

      <div className="consult-grid">
        <fieldset className="consult-col-small">
          <legend className="field-label">1. Sudah punya website?</legend>
          <div className="segmented">
            {[{ label: 'Belum', v: false }, { label: 'Sudah', v: true }].map((o) => (
              <button key={o.label} type="button" aria-pressed={hasWeb === o.v}
                className={hasWeb === o.v ? 'is-on' : ''} onClick={() => setHasWeb(o.v)}>
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="consult-col-wide">
          {!hasWeb ? (
            <fieldset>
              <legend className="field-label">2. Jenis jasa yang dibutuhkan</legend>
              <div className="chips">
                {jenisJasa.map((j) => (
                  <button key={j.id} type="button" aria-pressed={jenis === j.id}
                    className={`chip ${jenis === j.id ? 'is-on' : ''}`} onClick={() => setJenis(j.id)}>
                    {j.label}
                  </button>
                ))}
              </div>
              {jenis === 'Lainnya' && (
                <label className="field">
                  Tulis kebutuhanmu sendiri
                  <input value={custom} onChange={(e) => setCustom(e.target.value)}
                    placeholder="Contoh: website reservasi untuk barbershop" />
                </label>
              )}
            </fieldset>
          ) : (
            <fieldset>
              <legend className="field-label">2. Ingin dibantu apa? (boleh pilih lebih dari satu)</legend>
              <div className="chips">
                {bantuanJasa.map((b) => (
                  <button key={b.id} type="button" aria-pressed={!!help[b.id]}
                    className={`chip ${help[b.id] ? 'is-on' : ''}`}
                    onClick={() => setHelp({ ...help, [b.id]: !help[b.id] })}>
                    {help[b.id] ? '✓ ' : ''}{b.id}
                  </button>
                ))}
              </div>
              <label className="field">
                Alamat website kamu
                <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="www.namausaha.com" />
              </label>
            </fieldset>
          )}
        </div>
      </div>

      <div className="consult-footer">
        <p aria-live="polite"><span className="muted">Rekomendasi:</span> <strong>{summary}</strong></p>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary" data-track="zoom_request">Jadwalkan Zoom Gratis</a>
      </div>
    </section>
  );
}
