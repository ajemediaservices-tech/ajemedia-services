'use client';

import { useEffect, useRef, useState } from 'react';
import { MediaSlot } from '@/components/demo/McStage';

/*
  Galeri testimoni: foto atau video dari tiap acara, dengan kutipan klien bila ada.
  - Awalnya tampil 6 item, tombol "Lihat selengkapnya" membuka sisanya.
  - Item yang sudah punya foto atau video bisa dibuka besar (dialog, tutup dengan Escape),
    lengkap dengan tombol sebelumnya/berikutnya.
  - Item kosong menampilkan slot "Coba unggah" (file hanya tampil di perangkat pengunjung).
*/

export type GalleryItem = {
  event: string; role: string; client: string; quote: string; photo: string; video: string;
  f: { root?: string; quote?: string; client?: string; media?: string };
};

const FIRST = 6;
export const ytId = (u: string) => (u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1];

function Media({ it, big = false }: { it: GalleryItem; big?: boolean }) {
  const id = ytId(it.video);
  if (id) {
    return big
      ? <iframe src={`https://www.youtube.com/embed/${id}?playsinline=1&rel=0`} title={`Video testimoni ${it.event}`} width="900" height="506"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      // eslint-disable-next-line @next/next/no-img-element
      : <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`Cuplikan video: ${it.event}`} width="480" height="360" loading="lazy" />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={it.photo} alt={`Foto acara: ${it.event}`} width={big ? 1200 : 480} height={big ? 900 : 600} loading={big ? undefined : 'lazy'} />;
}

export function McGallery({ items }: { items: GalleryItem[] }) {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const shown = all ? items : items.slice(0, FIRST);
  const viewable = items.map((it, i) => (it.photo || ytId(it.video) ? i : -1)).filter((i) => i >= 0);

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

  return (
    <>
      <ul className="mc-gallery">
        {shown.map((it, i) => {
          const has = !!(it.photo || ytId(it.video));
          return (
            <li key={i} className={`mc-gal${has ? ' has-media' : ''}`} data-tina-field={it.f.root}>
              {has ? (
                <button type="button" className="mc-gal-media" data-tina-field={it.f.media} onClick={() => setOpen(i)}
                  aria-label={`Buka ${ytId(it.video) ? 'video' : 'foto'}: ${it.event}`}>
                  <Media it={it} />
                  {ytId(it.video) && (
                    <span className="mc-gal-play" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
                    </span>
                  )}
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
            <div className="mc-lb-media"><Media it={cur} big /></div>
            <div className="mc-lb-text">
              <p className="mc-gal-event">{[cur.event, cur.role].filter(Boolean).join(' · ')}</p>
              {cur.quote && <blockquote>{cur.quote}</blockquote>}
              {cur.client && <p className="mc-gal-who">{cur.client}</p>}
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
