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

export function ShowreelPlayer({ title = 'Showreel 2026', caption = '' }: { title?: string; caption?: string }) {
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
          <strong>{title}</strong>
          <small>{playing || progress > 0 ? 'Di website asli, video showreel diputar di sini.' : caption}</small>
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
const MONTH = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });
const WEEK = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Tanpa daftar dari admin, pakai pola contoh: akhir pekan kebanyakan sudah terisi.
function demoBooked(d: Date) {
  const day = d.getDay(), n = d.getDate() + d.getMonth() * 3;
  if (day === 6 || day === 0) return n % 3 !== 1;
  return n % 9 === 4;
}

function Calendar({ value, onPick, booked }: { value: string; onPick: (v: string) => void; booked: string[] }) {
  // Tanggal dari admin disimpan sebagai waktu UTC; ubah ke tanggal lokal pengunjung
  const set = new Set(booked.map((b) => iso(new Date(b))));
  const isBooked = set.size ? (d: Date) => set.has(iso(d)) : demoBooked;
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<Date | null>(null);
  useEffect(() => {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    setToday(t); setView(new Date(t.getFullYear(), t.getMonth(), 1));
  }, []);
  if (!today || !view) return <div className="mc-cal is-loading" aria-hidden="true" />;

  const first = (view.getDay() + 6) % 7; // Senin di kolom pertama
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const atStart = view.getFullYear() === today.getFullYear() && view.getMonth() === today.getMonth();
  const atEnd = (view.getFullYear() - today.getFullYear()) * 12 + view.getMonth() - today.getMonth() >= 11;
  const shift = (m: number) => setView(new Date(view.getFullYear(), view.getMonth() + m, 1));

  return (
    <div className="mc-cal">
      <div className="mc-cal-head">
        <button type="button" onClick={() => shift(-1)} disabled={atStart} aria-label="Bulan sebelumnya">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <p aria-live="polite">{MONTH.format(view)}</p>
        <button type="button" onClick={() => shift(1)} disabled={atEnd} aria-label="Bulan berikutnya">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <div className="mc-cal-grid">
        {WEEK.map((w) => <span key={w} className="mc-cal-w" aria-hidden="true">{w}</span>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} aria-hidden="true" />)}
        {Array.from({ length: days }, (_, i) => {
          const d = new Date(view.getFullYear(), view.getMonth(), i + 1);
          const v = iso(d), past = d < today, booked = !past && isBooked(d), on = v === value;
          const state = past ? 'sudah lewat' : booked ? 'sudah terisi' : 'kosong';
          return (
            <button key={v} type="button" disabled={past || booked} aria-pressed={on}
              aria-label={`${DAY.format(d)}, ${state}`}
              className={`mc-cal-d${booked ? ' is-booked' : ''}${on ? ' is-on' : ''}${v === iso(today) ? ' is-today' : ''}`}
              onClick={() => onPick(v)}>
              {i + 1}
            </button>
          );
        })}
      </div>
      <ul className="mc-cal-key" aria-label="Keterangan">
        <li><i className="k-free" />Kosong</li>
        <li><i className="k-booked" />{set.size ? 'Terisi' : 'Terisi (contoh)'}</li>
        <li><i className="k-on" />Pilihanmu</li>
      </ul>
    </div>
  );
}

export function DateCheck({ booked = [], name = 'Nadia' }: { booked?: string[]; name?: string }) {
  const [date, setDate] = useState('');
  const [kind, setKind] = useState('Wedding (akad + resepsi)');
  const [city, setCity] = useState('Semarang');
  const pretty = date ? DAY.format(new Date(date + 'T00:00:00')) : '';
  return (
    <form className="mc-check" onSubmit={(e) => { e.preventDefault(); if (date) window.dispatchEvent(new Event('ajemedia:demo-cta')); }}>
      <fieldset>
        <legend>Tanggal acara</legend>
        <Calendar value={date} onPick={setDate} booked={booked} />
      </fieldset>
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
          ? <>Pesan yang terkirim: <q>Halo {name}, apakah {pretty} masih kosong untuk {kind.toLowerCase()} di {city || 'kota saya'}?</q></>
          : 'Pilih tanggal yang masih kosong, pesan WhatsApp akan terisi otomatis.'}
      </p>
      <button type="submit" className="mc-btn" disabled={!date}>Cek tanggal di WhatsApp</button>
    </form>
  );
}
