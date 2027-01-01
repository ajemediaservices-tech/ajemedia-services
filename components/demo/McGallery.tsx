'use client';

import { useEffect, useRef, useState } from 'react';
import { MediaSlot } from '@/components/demo/McStage';

/*
  Galeri testimoni: foto atau video dari tiap acara, dengan kutipan klien bila ada.
  - Awalnya tampil 6 item, tombol "Lihat selengkapnya" membuka sisanya.
  - Item yang sudah punya foto atau video bisa dibuka besar (dialog, tutup dengan Escape),
    lengkap dengan tombol sebelumnya/berikutnya.
  - Video bisa dari YouTube atau Instagram (post atau reel). Video Instagram diputar lewat
    embed resmi Instagram di tampilan besar; di galeri tampil foto sampul bila diisi.
  - Item kosong menampilkan slot "Coba unggah" (file hanya tampil di perangkat pengunjung).
*/

export type GalleryItem = {
  event: string; role: string; client: string; quote: string; photo: string; video: string;
  f: { root?: string; quote?: string; client?: string; media?: string };
};

const FIRST = 6;
export const ytId = (u: string) => (u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1];
// instagram.com/p/KODE, /reel/KODE, /reels/KODE, /tv/KODE (dengan atau tanpa nama akun di depannya)
export const igCode = (u: string) => (u || '').match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?|tv)\/([\w-]{5,})/i)?.[1];

const kind = (it: GalleryItem) => (ytId(it.video) ? 'yt' : igCode(it.video) ? 'ig' : it.photo ? 'photo' : null);

const PlayIcon = () => (
  <span className="mc-gal-play" aria-hidden="true">
    <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
  </span>
);

/* Embed Instagram mengirim tinggi kontennya lewat postMessage ({"type":"MEASURE"}), dipakai untuk tinggi iframe. */
function InstagramEmbed({ code, title }: { code: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== 'https://www.instagram.com' || e.source !== ref.current?.contentWindow) return;
      try {
        const m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        const h = Number(m?.details?.height);
        if (m?.type === 'MEASURE' && h > 100) setHeight(Math.min(Math.ceil(h), 1400));
      } catch { /* pesan lain dari Instagram, abaikan */ }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [code]);

  return (
    <>
      {!loaded && <p className="mc-lb-loading" role="status">Memuat video dari Instagram</p>}
      <iframe ref={ref} key={code} src={`https://www.instagram.com/p/${code}/embed/`} title={title}
        width="420" height={height} style={{ height }} onLoad={() => setLoaded(true)}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </>
  );
}

function Thumb({ it }: { it: GalleryItem }) {
  const yt = ytId(it.video);
  if (yt) {
    // eslint-disable-next-line @next/next/no-img-element
    return <><img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt={`Cuplikan video: ${it.event}`} width="480" height="360" loading="lazy" /><PlayIcon /></>;
  }
  if (igCode(it.video)) {
    return it.photo ? (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={it.photo} alt={`Sampul video: ${it.event}`} width="480" height="600" loading="lazy" />
        <PlayIcon />
        <span className="mc-gal-src">Video Instagram</span>
      </>
    ) : (
      <span className="mc-gal-cover"><PlayIcon />Putar video Instagram</span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={it.photo} alt={`Foto acara: ${it.event}`} width="480" height="600" loading="lazy" />;
}

function Big({ it }: { it: GalleryItem }) {
  const yt = ytId(it.video);
  if (yt) {
    return <iframe src={`https://www.youtube.com/embed/${yt}?playsinline=1&rel=0`} title={`Video testimoni ${it.event}`} width="900" height="506"
      allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  }
  const ig = igCode(it.video);
  if (ig) return <InstagramEmbed code={ig} title={`Video Instagram: ${it.event}`} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={it.photo} alt={`Foto acara: ${it.event}`} width="1200" height="900" />;
}

export function McGallery({ items }: { items: GalleryItem[] }) {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const shown = all ? items : items.slice(0, FIRST);
  const viewable = items.map((it, i) => (kind(it) ? i : -1)).filter((i) => i >= 0);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: number) => {
    if (open === null) return;
    const pos = viewable.indexOf(open);
    setOpen(viewable[(pos + dir + viewable.length) % viewable.length]);
  };
  const cur = open !== null ? items[open] : null;
  const curKind = cur ? kind(cur) : null;
  const curIg = cur ? igCode(cur.video) : undefined;

  return (
    <>
      <ul className="mc-gallery">
        {shown.map((it, i) => {
          const k = kind(it);
          return (
            <li key={i} className={`mc-gal${k ? ' has-media' : ''}`} data-tina-field={it.f.root}>
              {k ? (
                <button type="button" className="mc-gal-media" data-tina-field={it.f.media} onClick={() => setOpen(i)}
                  aria-label={`${k === 'photo' ? 'Buka foto' : k === 'ig' ? 'Putar video Instagram' : 'Putar video'}: ${it.event}`}>
                  <Thumb it={it} />
                </button>
              ) : (
                <MediaSlot label={it.event || 'acara'} />
              )}
              <div className="mc-gal-body">
                <p className="mc-gal-event">{[it.event, it.role].filter(Boolean).join(' · ')}</p>
                {it.quote
                  ? <blockquote data-tina-field={it.f.quote}>{it.quote}</blockquote>
                  : <p className="mc-gal-ph" data-tina-field={it.f.quote}>[Kutipan asli dari klien, dengan izin]</p>}
                <p className="mc-gal-who" data-tina-field={it.f.client}>{it.client || '[Nama klien]'}</p>
              </div>
            </li>
          );
        })}
      </ul>

      {items.length > FIRST && (
        <div className="mc-gal-more">
          <button type="button" className="mc-pill" aria-expanded={all} onClick={() => setAll((a) => !a)}>
            {all ? 'Tampilkan lebih sedikit' : `Lihat selengkapnya (${items.length})`}
          </button>
        </div>
      )}

      <dialog ref={dlg} className="mc-lightbox" aria-label={cur ? `Testimoni ${cur.event}` : 'Testimoni'}
        onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) setOpen(null); }}>
        {cur && (
          <div className="mc-lb-in">
            <div className={`mc-lb-media${curKind === 'ig' ? ' is-ig' : ''}`}><Big it={cur} /></div>
            <div className="mc-lb-text">
              <p className="mc-gal-event">{[cur.event, cur.role].filter(Boolean).join(' · ')}</p>
              {cur.quote && <blockquote>{cur.quote}</blockquote>}
              {cur.client && <p className="mc-gal-who">{cur.client}</p>}
              {curKind === 'ig' && curIg && (
                <a className="mc-lb-link" href={`https://www.instagram.com/p/${curIg}/`} target="_blank" rel="noopener noreferrer">Video tidak muncul? Buka di Instagram</a>
              )}
            </div>
            <div className="mc-lb-nav">
              {viewable.length > 1 && <button type="button" onClick={() => step(-1)} aria-label="Sebelumnya">‹</button>}
              {viewable.length > 1 && <span aria-live="polite">{viewable.indexOf(open!) + 1} / {viewable.length}</span>}
              {viewable.length > 1 && <button type="button" onClick={() => step(1)} aria-label="Berikutnya">›</button>}
              <button type="button" className="mc-lb-close" onClick={() => setOpen(null)}>Tutup</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
