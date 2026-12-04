// Isi halaman bahasa Inggris (/en/) dari content/en.json, bisa diedit di /admin.
import enJson from '@/content/en.json';
import type { IconName } from '@/lib/data';

type Fact = { label: string; value: string };

export const en = enJson as {
  seoTitle: string;
  seoDescription: string;
  hero: { title: string; lead: string; priceLine: string; note: string; facts: Fact[] };
  clocks: { title: string; home: { city: string; tz: string }; cities: { city: string; tz: string }[] };
  caseStudy: {
    tag: string; title: string; text: string; image: string; url: string;
    stats: { value: string; label: string }[]; growth?: { label: string; from: string; to: string };
  };
  currencyNote: string;
  packages: { name: string; icon: IconName; price: string; time: string; fit: string; items: string[]; featured?: boolean }[];
  extraPage: string;
  included: string[];
  plans: { name: string; icon: IconName; price: string; unit: string; items: string[] }[];
  agency: { title: string; text: string; you: string[]; us: string[]; cta: string };
  steps: { title: string; desc: string }[];
  terms: { title: string; text: string }[];
  work: { title: string; tag: string; desc: string; image: string; url: string }[];
  contact: { title: string; text: string; email: string; emailSubject: string; waMessage: string };
};

export function mailto(subject: string, email = en.contact.email) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
