'use client';

import { useRef, useState } from 'react';

/*
  Tab pilihan teknologi untuk paket Coursework: contoh tugas, struktur folder yang diserahkan,
  dan isi serah terima. Pola ARIA tablist dengan panah kiri/kanan.
*/
const STACKS = [
  { id: 'html', label: 'HTML & CSS', task: 'Website profil UMKM atau kampus, responsif tanpa framework.',
    tree: 'tugas-web/\n├── index.html\n├── tentang.html\n├── kontak.html\n├── css/\n│   └── style.css\n├── js/\n│   └── menu.js\n└── README.md' },
  { id: 'python', label: 'Python', task: 'Aplikasi web Flask: sistem peminjaman buku perpustakaan dengan database SQLite.',
    tree: 'perpus-flask/\n├── app.py\n├── models.py\n├── templates/\n│   ├── base.html\n│   └── pinjam.html\n├── static/style.css\n├── requirements.txt\n└── README.md' },
  { id: 'react', label: 'React JS', task: 'Aplikasi to-do atau katalog produk dengan komponen, state, dan data dari API.',
    tree: 'katalog-react/\n├── src/\n│   ├── App.jsx\n│   ├── components/\n│   │   ├── ProductCard.jsx\n│   │   └── Filter.jsx\n│   └── api.js\n├── package.json\n└── README.md' },
  { id: 'java', label: 'Java', task: 'REST API Spring Boot untuk data mahasiswa, lengkap dengan CRUD.',
    tree: 'mahasiswa-api/\n├── src/main/java/.../\n│   ├── controller/MahasiswaController.java\n│   ├── model/Mahasiswa.java\n│   └── repository/MahasiswaRepository.java\n├── src/main/resources/application.properties\n├── pom.xml\n└── README.md' },
  { id: 'iot', label: 'Internet of Things', task: 'ESP32 membaca sensor suhu, mengirim data ke dashboard web seperti contoh di atas.',
    tree: 'smartroom-iot/\n├── firmware/\n│   └── smartroom.ino\n├── dashboard/\n│   ├── index.html\n│   └── app.js\n├── wiring-diagram.png\n└── README.md' },
];

export default function StackTabs() {
  const [active, setActive] = useState(STACKS[STACKS.length - 1].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = STACKS.findIndex((s) => s.id === active);
  const s = STACKS[idx];
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (idx + (e.key === 'ArrowRight' ? 1 : -1) + STACKS.length) % STACKS.length;
    setActive(STACKS[n].id);
    refs.current[n]?.focus();
  };
  return (
    <div className="ck-tabs">
      <div className="ck-tablist" role="tablist" aria-label="Pilih teknologi" onKeyDown={onKey}>
        {STACKS.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`ck-tab-${t.id}`}
            aria-selected={active === t.id} aria-controls={`ck-panel-${t.id}`} tabIndex={active === t.id ? 0 : -1}
            className={`ck-tab${active === t.id ? ' is-on' : ''}`} onClick={() => setActive(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="ck-panel" role="tabpanel" id={`ck-panel-${s.id}`} aria-labelledby={`ck-tab-${s.id}`}>
        <div>
          <p className="ck-panel-k">Contoh tugas</p>
          <p className="ck-panel-task">{s.task}</p>
          <p className="ck-panel-k">Yang kamu terima</p>
          <ul className="ck-deliver">
            <li>Source code lengkap, siap dijalankan</li>
            <li>README berisi cara menjalankan</li>
            <li>Penjelasan alur kode, supaya kamu paham dan siap presentasi</li>
          </ul>
        </div>
        <pre className="ck-tree" aria-label={`Struktur folder ${s.label}`}><code>{s.tree}</code></pre>
      </div>
    </div>
  );
}
