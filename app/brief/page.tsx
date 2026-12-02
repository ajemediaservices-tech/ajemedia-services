import type { Metadata } from 'next';
import SubPage from '@/components/SubPage';
import BriefApp from '@/components/BriefApp';

export const metadata: Metadata = {
  title: 'Brief Proyek Website | ajemedia services',
  description: 'Isi brief proyek website, kirim lewat WhatsApp, lalu jadwalkan Zoom konsultasi dengan ajemedia services.',
  robots: { index: false, follow: false },
};

export default function BriefPage() {
  return (
    <SubPage>
      <BriefApp />
    </SubPage>
  );
}
