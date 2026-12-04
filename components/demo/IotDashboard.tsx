'use client';

import { useEffect, useState } from 'react';

/*
  Dashboard contoh tugas IoT. Angkanya data simulasi (dibangkitkan di browser setiap 3 detik)
  dan ditandai jelas, bukan pembacaan sensor asli.
*/
const START = [27.1, 27.3, 27.0, 27.6, 28.0, 28.4, 28.9, 29.2, 29.0, 28.7, 28.5, 28.8, 29.3, 29.6, 29.4, 29.1, 28.6, 28.2, 27.9, 27.7];

export default function IotDashboard() {
  const [temps, setTemps] = useState(START);
  const [hum, setHum] = useState(68);
  const [at, setAt] = useState<string>('');
  useEffect(() => {
    const tick = () => {
      setTemps((t) => {
        const last = t[t.length - 1];
        const next = Math.round(Math.min(31, Math.max(26, last + (Math.random() - 0.5) * 0.8)) * 10) / 10;
        return [...t.slice(1), next];
      });
      setHum((h) => Math.round(Math.min(80, Math.max(55, h + (Math.random() - 0.5) * 3))));
      setAt(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    tick();
    const id = window.setInterval(tick, 3000);
    return () => window.clearInterval(id);
  }, []);

  const now = temps[temps.length - 1];
  const fanOn = now >= 29;
  const min = 26, max = 31, W = 300, H = 90;
  const pts = temps.map((v, i) => `${(i / (temps.length - 1)) * W},${H - ((v - min) / (max - min)) * H}`).join(' ');

  return (
    <div className="ck-dash">
      <div className="ck-dash-head">
        <span className="ck-live" aria-hidden="true" />
        <strong>Ruang Kelas B-204</strong>
        <span className="ck-sim">Data simulasi, bukan sensor asli</span>
      </div>
      <div className="ck-cards" aria-live="polite">
        <div className="ck-card"><span>Suhu</span><b>{now.toFixed(1)}°C</b></div>
        <div className="ck-card"><span>Kelembapan</span><b>{hum}%</b></div>
        <div className={`ck-card${fanOn ? ' is-on' : ''}`}><span>Kipas otomatis</span><b>{fanOn ? 'Menyala' : 'Mati'}</b></div>
      </div>
      <div className="ck-chart">
        <span className="ck-chart-t">Suhu 1 menit terakhir</span>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="90" preserveAspectRatio="none" role="img" aria-label={`Grafik suhu, nilai terakhir ${now.toFixed(1)} derajat`}>
          <line x1="0" x2={W} y1={H - ((29 - min) / (max - min)) * H} y2={H - ((29 - min) / (max - min)) * H} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1.5" />
          <polyline points={pts} fill="none" stroke="#7dd3fc" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="ck-chart-note">Garis kuning: batas 29°C, kipas menyala otomatis</span>
      </div>
      <p className="ck-upd">Diperbarui {at || '...'}</p>
    </div>
  );
}
