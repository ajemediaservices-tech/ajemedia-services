// Isi halaman bahasa Inggris (/en/) dari content/en.json, bisa diedit di /admin.
import enJson from '@/content/en.json';
import type { IconName } from '@/lib/data';

type Fact = { label: string; value: string };

export const en = enJson as {
  seoTitle: string;
  seoDescription: string;
  hero: { eyebrow: string; title: string; lead: string; facts: Fact[] };
  currencyNote: string;
  packages: { name: string; icon: IconName; price: string; time: string; fit: string; items: string[]; featured?: boolean }[];
  extraPage: string;
  included: string[];
  plans: { name: string; icon: IconName; price: string; unit: string; items: string[] }[];
  agency: { title: string; text: string; points: string[]; cta: string };
  steps: { title: string; desc: string }[];
  terms: { title: string; text: string }[];
  work: { title: string; tag: string; desc: string; image: string; url: string }[];
  contact: { title: string; text: string; email: string; emailSubject: string; waMessage: string };
};

export function mailto(subject: string, email = en.contact.email) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
