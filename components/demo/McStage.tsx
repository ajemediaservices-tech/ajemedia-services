'use client';

import { useEffect, useRef, useState } from 'react';

/*
  Bagian interaktif contoh website MC (tokoh fiktif "Nadia Larasati").
  Motion dipakai hanya di tempat yang menjelaskan sesuatu tentang profesi MC:
  - Showreel: gelombang suara bergerak saat "diputar", karena yang dijual MC adalah suaranya.
  - Contoh kalimat pembuka: berganti per jenis acara dan bahasa, supaya calon klien "mendengar" gayanya.
  Semua gerakan berhenti kalau pengguna memilih kurangi gerakan, dan showreel punya tombol jeda.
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

type Lang = 'id' | 'en' | 'jv';
const EVENTS = {
  wedding: {
    label: 'Wedding',
    handles: ['Akad dan resepsi, nasional maupun adat Jawa', 'Koordinasi dengan WO, band, dan fotografer', 'Rundown dijaga sampai acara selesai tepat waktu'],
    lines: {
      id: 'Bapak, Ibu, dan para tamu yang kami hormati, sebentar lagi kedua mempelai akan memasuki ruangan. Mari kita sambut dengan tepuk tangan yang paling meriah.',
      en: 'Ladies and gentlemen, in just a moment the bride and groom will make their entrance. Let us welcome them with your warmest applause.',
      jv: 'Para rawuh ingkang kinurmatan, sakedhap malih penganten sarimbit badhe tumuju ing sasana pawiwahan. Sumangga kita tampi kanthi keplok ingkang gumyak.',
    },
  },
  corporate: {
    label: 'Corporate',
    handles: ['Gathering, launching produk, awarding, seminar', 'Bilingual untuk tamu dan manajemen luar negeri', 'Mengatur sesi tanya jawab dan pergantian pembicara'],
    lines: {
      id: 'Selamat pagi. Sebelum kita mulai, mohon ponsel dalam mode senyap. Dua jam ke depan, kita akan mendengar langsung rencana perusahaan untuk tahun 2027.',
      en: 'Good morning, everyone. Before we begin, please set your phones to silent. Over the next two hours, we will hear first-hand about the company’s plans for 2027.',
      jv: 'Sugeng enjing. Saderengipun kawiwitan, nyuwun tulung ponselipun dipun damel mode senyap. Kalih jam ngajeng, kita badhe mirengaken rancangan perusahaan kangge taun 2027.',
    },
  },
  family: {
    label: 'Keluarga',
    handles: ['Ulang tahun, sweet seventeen, lamaran', 'Games dan ice breaking untuk semua umur', 'Bahasa disesuaikan dengan keluarga besar'],
    lines: {
      id: 'Malam ini kita berkumpul untuk satu orang yang sedang berulang tahun. Siapkan ponsel kalian, karena sebentar lagi lilinnya akan ditiup.',
      en: 'Tonight we are all here for one very special birthday. Get your phones ready, because the candles are about to be blown out.',
      jv: 'Dalu menika kita sami ngempal kangge satunggaling tiyang ingkang saweg ambal warsa. Cepakaken ponselipun, amargi sakedhap malih lilinipun badhe dipun sebul.',
    },
  },
} as const;
type EventKey = keyof typeof EVENTS;
const LANGS: { key: Lang; label: string }[] = [
  { key: 'id', label: 'Indonesia' },
  { key: 'en', label: 'English' },
  { key: 'jv', label: 'Jawa krama' },
];

export function VoiceSamples() {
  const [ev, setEv] = useState<EventKey>('wedding');
  const [lang, setLang] = useState<Lang>('id');
  const e = EVENTS[ev];
  return (
    <div className="mc-voice">
      <div className="mc-tabs" role="tablist" aria-label="Jenis acara">
        {(Object.keys(EVENTS) as EventKey[]).map((k) => (
          <button key={k} type="button" role="tab" id={`mc-tab-${k}`} aria-selected={ev === k} aria-controls="mc-panel" className={ev === k ? 'is-on' : ''} onClick={() => setEv(k)}>
            {EVENTS[k].label}
          </button>
        ))}
      </div>
      <div id="mc-panel" role="tabpanel" aria-labelledby={`mc-tab-${ev}`} className="mc-panel">
        <ul className="mc-handles">{e.handles.map((h) => <li key={h}>{h}</li>)}</ul>
        <div className="mc-line">
          <div className="mc-line-head">
            <p>Contoh kalimat pembuka</p>
            <div className="mc-langs" role="group" aria-label="Bahasa">
              {LANGS.map((l) => (
                <button key={l.key} type="button" aria-pressed={lang === l.key} className={lang === l.key ? 'is-on' : ''} onClick={() => setLang(l.key)}>{l.label}</button>
              ))}
            </div>
          </div>
          {/* key berganti -> kalimat muncul ulang dengan animasi pendek (0,4 detik) */}
          <blockquote key={`${ev}-${lang}`} lang={lang === 'en' ? 'en' : lang === 'jv' ? 'jv' : 'id'}>
            {e.lines[lang]}
          </blockquote>
        </div>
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
