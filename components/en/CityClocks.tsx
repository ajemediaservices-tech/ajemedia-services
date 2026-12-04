'use client';

import { useEffect, useState } from 'react';

type City = { city: string; tz: string };

/* Menit selisih zona waktu terhadap UTC pada saat ini (ikut perubahan jam musim panas, misalnya Sydney). */
function offsetMinutes(tz: string, at: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
  }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));
  return Math.round((asUtc - at.getTime()) / 60000);
}

function diffText(mins: number, home: string): string {
  if (mins === 0) return `same time as ${home}`;
  const h = Math.abs(mins) / 60;
  const n = Number.isInteger(h) ? String(h) : h.toFixed(1);
  return `${n} ${h === 1 ? 'hour' : 'hours'} ${mins > 0 ? 'ahead of' : 'behind'} ${home}`;
}

/*
  Jam kota yang berjalan: alasan nyata klien luar memilih tim ini adalah selisih waktu yang kecil.
  Sebelum JavaScript jalan (atau kalau zona waktu tidak dikenali browser) jam tampil "--:--", selisih tetap dari teks statis.
  Diperbarui tiap 30 detik, tanpa animasi.
*/
export default function CityClocks({ title, home, cities }: { title: string; home: City; cities: City[] }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  const time = (tz: string) => {
    if (!now) return '--:--';
    try { return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(now); }
    catch { return '--:--'; }
  };
  const diff = (tz: string) => {
    if (!now) return '';
    try { return diffText(offsetMinutes(tz, now) - offsetMinutes(home.tz, now), home.city); }
    catch { return ''; }
  };

  return (
    <aside className="enx-clocks" aria-label={title}>
      <p className="enx-clocks-title">{title}</p>
      <div className="enx-clock is-home">
        <span className="enx-clock-city">{home.city} <span className="enx-clock-us">(us)</span></span>
        <time className="enx-clock-time" aria-live="off">{time(home.tz)}</time>
      </div>
      <ul>
        {cities.map((c) => (
          <li key={c.tz} className="enx-clock">
            <span className="enx-clock-city">
              {c.city}
              <span className="enx-clock-diff">{diff(c.tz)}</span>
            </span>
            <time className="enx-clock-time">{time(c.tz)}</time>
          </li>
        ))}
      </ul>
    </aside>
  );
}
