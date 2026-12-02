import type { Metadata } from 'next';
import SubPage from '@/components/SubPage';
import BriefApp from '@/components/BriefApp';

// Halaman tim (dikunci di worker.js): baca brief klien, buat invoice, konfirmasi Zoom
export const metadata: Metadata = {
  title: 'Brief Klien | ajemedia services',
  robots: { index: false, follow: false },
};

export default function BriefLihatPage() {
  return (
    <SubPage>
      <BriefApp area="team" />
    </SubPage>
  );
}
