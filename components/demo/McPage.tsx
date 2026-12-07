'use client';

import { useMemo } from 'react';
import { tinaField, useTina } from 'tinacms/dist/react';
import { McHeader, McScrollTop } from '@/components/demo/McChrome';
import { McGallery, ytId, type GalleryItem } from '@/components/demo/McGallery';
import { DateCheck, ShowreelPlayer } from '@/components/demo/McStage';

/*
  Isi halaman contoh MC, dibaca dari content/demo/mc.json.
  useTina: di luar editor, data dipakai apa adanya. Di dalam editor TinaCMS (/mc-admin/), perubahan
  tampil langsung, dan tinaField membuat setiap teks atau foto bisa diklik untuk dibuka di panel edit.
*/

type Str = string | null | undefined;
export type McData = {
  name: Str; role: Str; lead: Str; photo?: Str;
  showreel?: { title?: Str; caption?: Str; video?: Str } | null;
  strengths?: ({ title?: Str; text?: Str } | null)[] | null;
  eventsIntro?: Str;
  events?: ({ category?: Str; title?: Str; venue?: Str; guests?: Str; language?: Str; photo?: Str } | null)[] | null;
  testimonialsIntro?: Str;
  testimonials?: ({ client?: Str; role?: Str; event?: Str; quote?: Str; photo?: Str; video?: Str } | null)[] | null;
  packagesIntro?: Str;
  packages?: ({ name?: Str; duration?: Str; price?: Str; includes?: Str[] | null } | null)[] | null;
  addon?: { name?: Str; text?: Str; price?: Str } | null;
  packagesNote?: Str;
  bookedDates?: ({ date?: Str; note?: Str } | null)[] | null;
  steps?: Str[] | null;
  instagram?: Str;
};

// Query harus sama dengan skema di tina/config.ts
const QUERY = `query mc($relativePath: String!) { mc(relativePath: $relativePath) {
  name role lead photo
  showreel { title caption video }
  strengths { title text }
  eventsIntro
  events { category title venue guests language photo }
  testimonialsIntro
  testimonials { client role event quote photo video }
  packagesIntro
  packages { name duration price includes }
  addon { name text price }
  packagesNote
  bookedDates { date note }
  steps
  instagram
} }`;

const s = (v: Str) => v || '';

export function McPage({ initial }: { initial: McData }) {
  // Objek tetap (useMemo) supaya useTina tidak memproses ulang data di setiap render
  const seed = useMemo(() => ({ query: QUERY, variables: { relativePath: 'mc.json' }, data: { mc: initial } }), [initial]);
  const { data } = useTina(seed);
  const d = data.mc;
  const first = s(d.name).split(' ')[0] || 'MC';
  const booked = (d.bookedDates || []).map((b) => b?.date).filter((x): x is string => !!x);
  const reelId = ytId(s(d.showreel?.video));

  const gallery: GalleryItem[] = (d.testimonials || []).filter(Boolean).map((t) => ({
    event: s(t!.event), role: s(t!.role), client: s(t!.client), quote: s(t!.quote), photo: s(t!.photo), video: s(t!.video),
    f: { root: tinaField(t!), quote: tinaField(t!, 'quote'), client: tinaField(t!, 'client'), media: tinaField(t!, t!.video ? 'video' : 'photo') },
  }));

  return (
    <div className="mc">
      <McHeader name={s(d.name)} nameField={tinaField(d, 'name')} />
      <main id="main">
        {/* ---------- Bagian atas: foto MC dan nilai dirinya ---------- */}
        <section className="mc-stage" aria-labelledby="mc-title">
          <div className="mc-hero">
            <div className="mc-hero-copy">
              <p className="mc-role" data-tina-field={tinaField(d, 'role')}>{d.role}</p>
              <h1 id="mc-title" data-tina-field={tinaField(d, 'name')}>{d.name}</h1>
              <p className="mc-lead" data-tina-field={tinaField(d, 'lead')}>{d.lead}</p>
              <div className="mc-hero-actions">
                <a href="#booking" className="mc-btn">Cek tanggal acara</a>
                <a href="#showreel" className="mc-btn-ghost">Tonton showreel</a>
              </div>
            </div>
            <figure className={`mc-portrait${d.photo ? ' has-photo' : ''}`} data-tina-field={tinaField(d, 'photo')}>
              {d.photo
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={d.photo} alt={`Foto ${d.name}`} width="720" height="900" fetchPriority="high" />
                : (
                  <div className="mc-portrait-ph">
                    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                    <span>[Foto MC]</span>
                    <small>Diunggah lewat halaman admin</small>
                  </div>
                )}
              <figcaption className="mc-portrait-tag"><i aria-hidden="true" /> {d.role}</figcaption>
            </figure>
          </div>

          <ol className="mc-values">
            {(d.strengths || []).map((v, i) => v && (
              <li key={i} data-tina-field={tinaField(v)}>
                <span aria-hidden="true">0{i + 1}</span>
                <h2 data-tina-field={tinaField(v, 'title')}>{v.title}</h2>
                <p data-tina-field={tinaField(v, 'text')}>{v.text}</p>
              </li>
            ))}
          </ol>

          <div id="showreel" className="mc-reel-wrap" data-tina-field={d.showreel ? tinaField(d.showreel) : undefined}>
            {reelId
              ? (
                <figure className="mc-reel mc-reel-video">
                  <iframe src={`https://www.youtube.com/embed/${reelId}?playsinline=1&rel=0`} title={s(d.showreel?.title) || 'Showreel'}
                    width="1120" height="630" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                </figure>
              )
              : <ShowreelPlayer title={s(d.showreel?.title) || 'Showreel'} caption={s(d.showreel?.caption)} />}
          </div>
        </section>

        {/* ---------- Jejak acara ---------- */}
        <section id="acara" className="mc-sec" aria-labelledby="mc-jejak">
          <div className="mc-head">
            <h2 id="mc-jejak">Jejak acara</h2>
            <p data-tina-field={tinaField(d, 'eventsIntro')}>{d.eventsIntro}</p>
          </div>
          <ul className="mc-events" aria-label="Daftar acara">
            {(d.events || []).map((e, i) => e && (
              <li key={i} className="mc-event" data-tina-field={tinaField(e)}>
                <div className={`mc-event-media${e.photo ? ' has-photo' : ''}`} data-tina-field={tinaField(e, 'photo')}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {e.photo && <img src={e.photo} alt={`Foto acara: ${e.title}`} width="640" height="400" loading="lazy" />}
                  <span className="mc-chip">{e.category}</span>
                  {!e.photo && <span className="mc-event-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
                  {!e.photo && <span className="mc-event-ph">[Foto acara]</span>}
                </div>
                <div className="mc-event-body">
                  <h3 data-tina-field={tinaField(e, 'title')}>{e.title}</h3>
                  <p data-tina-field={tinaField(e, 'venue')}>{e.venue}</p>
                  <ul className="mc-event-meta">
                    {e.guests && <li data-tina-field={tinaField(e, 'guests')}>{e.guests}</li>}
                    {e.language && <li data-tina-field={tinaField(e, 'language')}>{e.language}</li>}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Galeri testimoni ---------- */}
        <section id="galeri" className="mc-sec" aria-labelledby="mc-testi">
          <div className="mc-head">
            <h2 id="mc-testi">Galeri testimoni</h2>
            <p data-tina-field={tinaField(d, 'testimonialsIntro')}>{d.testimonialsIntro}</p>
          </div>
          <McGallery items={gallery} />
        </section>

        {/* ---------- Paket ---------- */}
        <section id="paket-mc" className="mc-sec" aria-labelledby="mc-paket">
          <div className="mc-head">
            <h2 id="mc-paket">Paket</h2>
            <p data-tina-field={tinaField(d, 'packagesIntro')}>{d.packagesIntro}</p>
          </div>
          <ul className="mc-packs">
            {(d.packages || []).map((p, i) => p && (
              <li key={i} className="mc-pack" data-tina-field={tinaField(p)}>
                <div className="mc-pack-top">
                  <p className="mc-pack-dur" data-tina-field={tinaField(p, 'duration')}>{p.duration}</p>
                  <h3 data-tina-field={tinaField(p, 'name')}>{p.name}</h3>
                  <p className="mc-pack-price" data-tina-field={tinaField(p, 'price')}><small>mulai</small>{p.price}</p>
                </div>
                <ul data-tina-field={tinaField(p, 'includes')}>{(p.includes || []).map((x, j) => x && <li key={j}>{x}</li>)}</ul>
                <a href="#booking" className="mc-pack-cta">Cek tanggal untuk paket ini</a>
              </li>
            ))}
          </ul>
          {d.addon?.name && (
            <div className="mc-addon" data-tina-field={tinaField(d.addon)}>
              <div><strong>{d.addon.name}</strong><span>{d.addon.text}</span></div>
              <b>{d.addon.price}</b>
            </div>
          )}
          <p className="mc-note" data-tina-field={tinaField(d, 'packagesNote')}>{d.packagesNote}</p>
        </section>

        {/* ---------- Booking ---------- */}
        <section id="booking" className="mc-sec mc-booking" aria-labelledby="mc-book">
          <div className="mc-book-copy">
            <h2 id="mc-book">Cek tanggal</h2>
            <ol className="mc-steps" data-tina-field={tinaField(d, 'steps')}>
              {(d.steps || []).map((x, i) => x && <li key={i}><b>{String(i + 1).padStart(2, '0')}</b> {x}</li>)}
            </ol>
          </div>
          <div data-tina-field={tinaField(d, 'bookedDates')}>
            <DateCheck booked={booked} name={first} />
          </div>
        </section>

        <footer className="mc-end">
          <p>{d.name} · MC &amp; pembawa acara</p>
          <p className="mc-end-small" data-tina-field={tinaField(d, 'instagram')}>{d.instagram} · tokoh fiktif untuk contoh</p>
        </footer>
      </main>
      <McScrollTop />
    </div>
  );
}
