import type { Metadata } from 'next';
import SubPage from '@/components/SubPage';
import InvoiceApp from '@/components/InvoiceApp';

// Halaman publik untuk klien: hanya menampilkan invoice dari link yang dikirim admin
export const metadata: Metadata = {
  title: 'Invoice | ajemedia services',
  robots: { index: false, follow: false },
};

export default function TagihanPage() {
  return (
    <SubPage wide>
      <InvoiceApp area="client" />
    </SubPage>
  );
}
