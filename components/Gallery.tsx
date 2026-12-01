'use client';

import { useState } from 'react';
import Swipe from './Swipe';
import { gallery, galleryCategories, type GalleryCategory } from '@/lib/data';

type Filter = 'Semua' | GalleryCategory;

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('Semua');
  const items = filter === 'Semua' ? gallery : gallery.filter((g) => g.category === filter);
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
            <button key={o} type="button" className={`chip${filter === o ? ' is-on' : ''}`} aria-pressed={filter === o} onClick={() => setFilter(o)}>
              {o} <span className="chip-count">{n}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{`Menampilkan ${items.length} proyek`}</p>

      {/* key memaksa carousel HP mulai dari awal dan titiknya dihitung ulang tiap ganti kategori */}
      <Swipe key={filter} className="gallery-grid" label="Galeri karya, geser untuk melihat proyek lain">
        {items.map((g) => (
          <figure key={g.title} className="gallery-item">
            <div className="gallery-cover">
              {g.image
                ? <img src={g.image} alt={`Tampilan ${g.title}`} width={640} height={400} loading="lazy" />
                : <div className="gallery-fallback" aria-hidden="true">{g.mono ?? g.title.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</div>}
            </div>
            <figcaption>
              <span className="gallery-tag">{g.tag}</span>
              <p className="gallery-title">
                {g.url ? <a href={g.url} target="_blank" rel="noopener noreferrer">{g.title}</a> : g.title}
              </p>
              <p className="muted small">{g.desc}</p>
            </figcaption>
          </figure>
        ))}
      </Swipe>
    </section>
  );
}
