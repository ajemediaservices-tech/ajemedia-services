'use client';

import { useEffect, useRef, useState } from 'react';

/*
  Bagian interaktif contoh website MC (tokoh fiktif "Nadia Larasati").
  - Showreel: gelombang suara bergerak saat "diputar", karena yang dijual MC adalah suaranya. Ada tombol jeda.
  - MediaSlot: tempat foto atau video testimoni acara. Pengunjung contoh bisa mencoba mengunggah dari HP
    untuk melihat tampilannya; file hanya ditampilkan di perangkat itu (URL lokal), tidak dikirim ke mana pun.
  - DateCheck: form cek tanggal yang menyusun pesan WhatsApp.
  Gerakan berhenti kalau pengguna memilih kurangi gerakan.
*/

const BARS = 36;

export function ShowreelPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const raf = useRef<number | null>(null);
  const start = useRef(0);
  const DURATION = 14000; // simulasi 14 detik, lalu berhenti sendiri

  useEffect(() => {
    if (!playing) return;
    start.current = performance.now() - (progress / 100) * DURATION;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start.current) / DURATION) * 100);
      setProgress(p);
      if (p >= 100) { setPlaying(false); return; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const toggle = () => {
    if (!playing && progress >= 100) setProgress(0);
    setPlaying((p) => !p);
  };
  const secs = Math.round((progress / 100) * 134);
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

  return (
    <figure className={`mc-reel${playing ? ' is-playing' : ''}`} aria-label="Showreel Nadia (contoh)">
      <div className="mc-reel-top">
        <span className="mc-onair" aria-hidden="true"><i /> ON AIR</span>
        <span className="mc-reel-time" aria-hidden="true">{time} / 2:14</span>
      </div>
      <div className="mc-wave" aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => (
          <span key={i} style={{ ['--i' as string]: i, ['--h' as string]: `${28 + ((i * 37) % 64)}%` }} />
        ))}
      </div>
      <div className="mc-reel-bar" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <figcaption className="mc-reel-foot">
        <button type="button" className="mc-play" onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Jeda showreel' : 'Putar showreel'}>
          {playing
            ? <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>}
        </button>
        <span>
          <strong>Showreel 2026</strong>
          <small>{playing || progress > 0 ? 'Di website asli, video showreel diputar di sini.' : 'Pembukaan akad, games gathering, penutupan resepsi'}</small>
        </span>
      </figcaption>
    </figure>
  );
}

type Media = { url: string; kind: 'image' | 'video'; name: string };

export function MediaSlot({ label }: { label: string }) {
  const [media, setMedia] = useState<Media | null>(null);
  const input = useRef<HTMLInputElement>(null);

  // Lepas URL lokal saat diganti atau saat halaman ditutup
  useEffect(() => () => { if (media) URL.revokeObjectURL(media.url); }, [media]);

  const pick = (f: File | undefined) => {
    if (!f) return;
    const kind = f.type.startsWith('video/') ? 'video' : f.type.startsWith('image/') ? 'image' : null;
    if (!kind) return;
    setMedia({ url: URL.createObjectURL(f), kind, name: f.name });
  };

  return (
    <div className={`mc-media${media ? ' has-media' : ''}`}>
      {media ? (
        media.kind === 'video'
          ? <video src={media.url} controls playsInline preload="metadata" aria-label={`Video testimoni: ${label}`} />
          // eslint-disable-next-line @next/next/no-img-element
          : <img src={media.url} alt={`Foto acara: ${label}`} />
      ) : (
        <div className="mc-media-empty">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          <span>Foto atau video acara</span>
        </div>
      )}
      <input ref={input} type="file" accept="image/*,video/*" className="sr-only" tabIndex={-1} aria-hidden="true"
        onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ''; }} />
      <div className="mc-media-actions">
        <button type="button" onClick={() => input.current?.click()}>{media ? 'Ganti' : 'Coba unggah'}</button>
        {media && <button type="button" onClick={() => setMedia(null)}>Hapus</button>}
      </div>
    </div>
  );
}

const DAY = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export function DateCheck() {
  const [date, setDate] = useState('');
  const [kind, setKind] = useState('Wedding (akad + resepsi)');
  const [city, setCity] = useState('Semarang');
  const [minDate, setMinDate] = useState('');
  useEffect(() => { setMinDate(new Date().toISOString().slice(0, 10)); }, []);
  const pretty = date ? DAY.format(new Date(date + 'T00:00:00')) : '';
  return (
    <form className="mc-check" onSubmit={(e) => { e.preventDefault(); window.dispatchEvent(new Event('ajemedia:demo-cta')); }}>
      <label>
        Tanggal acara
        <input type="date" required value={date} min={minDate || undefined} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        Jenis acara
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          <option>Wedding (akad + resepsi)</option>
          <option>Wedding (resepsi saja)</option>
          <option>Corporate event</option>
          <option>Acara keluarga</option>
        </select>
      </label>
      <label>
        Kota
        <input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
      </label>
      <p className="mc-check-preview" aria-live="polite">
        {pretty
          ? <>Pesan yang terkirim: <q>Halo Nadia, apakah {pretty} masih kosong untuk {kind.toLowerCase()} di {city || 'kota saya'}?</q></>
          : 'Pilih tanggal dulu, pesan WhatsApp akan terisi otomatis.'}
      </p>
      <button type="submit" className="mc-btn">Cek tanggal di WhatsApp</button>
    </form>
  );
}
