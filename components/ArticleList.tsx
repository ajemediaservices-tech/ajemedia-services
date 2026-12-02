import Link from 'next/link';
import { IconCard } from './PageParts';
import { formatDate, getCategories, getCities, type Article } from '@/lib/content';

/* Daftar & filter artikel. Filter berupa link ke halaman statis (/artikel/kategori/.., /artikel/kota/..),
   jadi tiap kategori & kota punya alamat sendiri yang bisa diindeks Google, tanpa JavaScript. */

export function ArticleFilters({ active }: { active?: { type: 'kategori' | 'kota'; slug: string } }) {
  const cats = getCategories();
  const cities = getCities();
  const chip = (href: string, label: string, on: boolean, count?: number) => (
    <Link key={href} href={href} className={`chip${on ? ' is-on' : ''}`} aria-current={on ? 'page' : undefined}>
      {label}{count !== undefined && <span className="chip-count">{count}</span>}
    </Link>
  );
  return (
    <nav className="ab-filters" aria-label="Filter artikel">
      <div className="ab-filter-row">
        <span className="ab-filter-label">Topik</span>
        <div className="chips">
          {chip('/artikel/', 'Semua', !active)}
          {cats.map((c) => chip(`/artikel/kategori/${c.slug}/`, c.name, active?.type === 'kategori' && active.slug === c.slug, c.count))}
        </div>
      </div>
      {cities.length > 0 && (
        <div className="ab-filter-row">
          <span className="ab-filter-label">Kota</span>
          <div className="chips">
            {cities.map((c) => chip(`/artikel/kota/${c.slug}/`, c.name, active?.type === 'kota' && active.slug === c.slug, c.count))}
          </div>
        </div>
      )}
    </nav>
  );
}

export function ArticleGrid({ articles, headingLevel = 2 }: { articles: Article[]; headingLevel?: 2 | 3 }) {
  if (!articles.length) return <p className="muted">Belum ada artikel.</p>;
  return (
    <ul className="ab-services ab-articles">
      {articles.map((a) => (
        <li key={a.slug}>
          <IconCard
            href={`/artikel/${a.slug}/`}
            icon={a.city ? 'pin' : 'page'}
            meta={[a.city, a.category, `${a.minutes} menit baca`].filter(Boolean).join(' · ')}
            title={a.title}
            desc={a.description}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}

export { formatDate };
