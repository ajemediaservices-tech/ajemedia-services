'use client';

import { useMemo } from 'react';
import { tinaField, useTina } from 'tinacms/dist/react';
import { DemoCta } from '@/components/DemoCta';
import { DateCheck, MediaSlot, ShowreelPlayer } from '@/components/demo/McStage';

/*
  Isi halaman contoh MC, dibaca dari content/demo/mc.json.
  useTina: di luar editor, data dipakai apa adanya. Di dalam editor TinaCMS (/mc-admin/), perubahan
  tampil langsung, dan tinaField membuat setiap teks atau foto bisa diklik untuk dibuka di panel edit.
*/

type Str = string | null | undefined;
export type McData = {
  name: Str; role: Str; lead: Str;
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
  name role lead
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

const ytId = (u: Str) => (u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1];

function Video({ url, title }: { url: Str; title: string }) {
  const id = ytId(url);
  if (id) {
    return <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} width="560" height="700" loading="lazy"
      allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" />;
  }
  return (
    <a className="mc-media-link" href={url || '#'} target="_blank" rel="noopener noreferrer">Tonton video di Instagram</a>
  );
}

export function McPage({ initial }: { initial: McData }) {
  // Objek tetap (useMemo) supaya useTina tidak memproses ulang data di setiap render
  const seed = useMemo(() => ({ query: QUERY, variables: { relativePath: 'mc.json' }, data: { mc: initial } }), [initial]);
  const { data } = useTina(seed);
  const d = data.mc;
  const first = (d.name || '').split(' ')[0] || 'MC';
  const booked = (d.bookedDates || []).map((b) => b?.date).filter((x): x is string => !!x);

  return (
    <main className="mc" id="main">
      {/* ---------- Panggung (hero): nilai diri MC ---------- */}
      <section className="mc-stage" aria-labelledby="mc-title">
        <header className="mc-top">
          <span className="mc-name" data-tina-field={tinaField(d, 'name')}>{d.name}</span>
          <nav aria-label="Menu contoh">
            <a href="#acara">Acara</a><a href="#testimoni">Testimoni</a><a href="#paket-mc">Paket</a><a href="#booking">Booking</a>
          </nav>
          <a href="#booking" className="mc-top-cta">Cek tanggal</a>
        </header>

        <div className="mc-hero">
          <div className="mc-hero-copy">
            <p className="mc-role" data-tina-field={tinaField(d, 'role')}>{d.role}</p>
            <h1 id="mc-title" data-tina-field={tinaField(d, 'name')}>{d.name}</h1>
            <p className="mc-lead" data-tina-field={tinaField(d, 'lead')}>{d.lead}</p>
            <div className="mc-hero-actions">
              <a href="#booking" className="mc-btn">Cek tanggal acara</a>
              <a href="#testimoni" className="mc-btn-ghost">Lihat testimoni</a>
            </div>
          </div>
          <div data-tina-field={d.showreel ? tinaField(d.showreel) : undefined}>
            {ytId(d.showreel?.video)
              ? <div className="mc-reel mc-reel-video"><Video url={d.showreel?.video} title={d.showreel?.title || 'Showreel'} /></div>
              : <ShowreelPlayer title={d.showreel?.title || 'Showreel'} caption={d.showreel?.caption || ''} />}
          </div>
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
        <p className="mc-slot">Logo WO, EO, venue, dan perusahaan yang pernah bekerja sama tampil di sini, dengan izin mereka.</p>
      </section>

      {/* ---------- Testimoni foto / video ---------- */}
      <section id="testimoni" className="mc-sec" aria-labelledby="mc-testi">
        <div className="mc-head">
          <h2 id="mc-testi">Testimoni</h2>
          <p data-tina-field={tinaField(d, 'testimonialsIntro')}>{d.testimonialsIntro}</p>
        </div>
        <ul className="mc-testis">
          {(d.testimonials || []).map((t, i) => t && (
            <li key={i} className="mc-testi" data-tina-field={tinaField(t)}>
              {t.video
                ? <div className="mc-media has-media" data-tina-field={tinaField(t, 'video')}><Video url={t.video} title={`Testimoni ${t.event || ''}`} /></div>
                : t.photo
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <div className="mc-media has-media" data-tina-field={tinaField(t, 'photo')}><img src={t.photo} alt={`Foto acara: ${t.event || ''}`} width="400" height="500" loading="lazy" /></div>
                  : <MediaSlot label={t.event || 'acara'} />}
              <div className="mc-testi-body">
                {t.quote
                  ? <blockquote className="mc-testi-quote is-real" data-tina-field={tinaField(t, 'quote')}>{t.quote}</blockquote>
                  : <p className="mc-testi-quote" data-tina-field={tinaField(t, 'quote')}>[Kutipan asli dari klien, dengan izin]</p>}
                <p className="mc-testi-who">
                  <strong data-tina-field={tinaField(t, 'client')}>{t.client || '[Nama klien]'}</strong>
                  {[t.role, t.event].filter(Boolean).join(' · ')}
                </p>
              </div>
            </li>
          ))}
        </ul>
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
              <p className="mc-pack-dur" data-tina-field={tinaField(p, 'duration')}>{p.duration}</p>
              <h3 data-tina-field={tinaField(p, 'name')}>{p.name}</h3>
              <p className="mc-pack-price" data-tina-field={tinaField(p, 'price')}>{p.price}</p>
              <ul data-tina-field={tinaField(p, 'includes')}>{(p.includes || []).map((x, j) => x && <li key={j}>{x}</li>)}</ul>
              <a href="#booking" className="mc-pack-cta">Cek tanggal</a>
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
            {(d.steps || []).map((s, i) => s && <li key={i}><b>{String(i + 1).padStart(2, '0')}</b> {s}</li>)}
          </ol>
          <div className="mc-press">
            <p><strong>Untuk WO, EO, dan venue</strong> Profil PDF berisi foto, daftar acara, paket, dan rider teknis.</p>
            <DemoCta className="mc-btn-ghost dark">Unduh profil PDF</DemoCta>
          </div>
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
  );
}
