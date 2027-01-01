'use client';

import { useState } from 'react';
import Swipe from './Swipe';
import { gallery, galleryCategories, type GalleryCategory } from '@/lib/data';
import { safeUrl } from '@/lib/share';

type Filter = 'Semua' | GalleryCategory;

// Tampilan awal ringkas: satu baris kartu, sisanya dibuka lewat tombol.
const LIMIT = 3;

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('Semua');
  const [expanded, setExpanded] = useState(false);
  const all = filter === 'Semua' ? gallery : gallery.filter((g) => g.category === filter);
  const items = expanded ? all : all.slice(0, LIMIT);
  // Kategori tanpa proyek tidak ditampilkan, supaya tidak ada tombol yang hasilnya kosong.
  const options: Filter[] = ['Semua', ...galleryCategories.filter((c) => gallery.some((g) => g.category === c))];

  return (
    <section id="galeri" className="section" aria-labelledby="galeri-title">
      <div className="section-head">
        <h2 id="galeri-title" className="section-title">Yang sudah pernah dikerjakan</h2>
      </div>

      <div className="chips gallery-filter" role="group" aria-label="Filter kategori karya">
        {options.map((o) => {
          const n = o === 'Semua' ? gallery.length : gallery.filter((g) => g.category === o).length;
          return (
            <button key={o} type="button" className={`chip${filter === o ? ' is-on' : ''}`} aria-pressed={filter === o} onClick={() => { setFilter(o); setExpanded(false); }}>
              {o} <span className="chip-count">{n}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{`Menampilkan ${items.length} dari ${all.length} proyek`}</p>

      {/* key memaksa carousel HP mulai dari awal dan titiknya dihitung ulang tiap ganti kategori */}
      <Swipe id="galeri-list" key={`${filter}-${expanded}`} className="gallery-grid" label="Galeri karya, geser untuk melihat proyek lain">
        {items.map((g) => {
          const href = safeUrl(g.url);
          return (
            <figure key={g.title} className="gallery-item">
              <div className="gallery-cover">
                {g.image
                  ? <img src={g.image} alt={`Tampilan ${g.title}`} width={640} height={400} loading="lazy" />
                  : <div className="gallery-fallback" aria-hidden="true">{g.mono || g.title.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</div>}
              </div>
              <figcaption>
                <span className="gallery-tag">{g.tag}</span>
                <p className="gallery-title">
                  {href ? <a href={href} target="_blank" rel="noopener noreferrer">{g.title}</a> : g.title}
                </p>
                <p className="muted small">{g.desc}</p>
              </figcaption>
            </figure>
          );
        })}
      </Swipe>

      {all.length > LIMIT && (
        <div className="gallery-more">
          <button type="button" className="btn-outline" aria-expanded={expanded} aria-controls="galeri-list" onClick={() => setExpanded((v) => !v)}>
            {expanded ? 'Tampilkan lebih sedikit' : `Lihat selengkapnya (${all.length - LIMIT} lagi)`}
          </button>
        </div>
      )}
    </section>
  );
}
