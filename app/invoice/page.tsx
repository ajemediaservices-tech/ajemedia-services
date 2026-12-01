import type { Metadata } from 'next';
import SubPage from '@/components/SubPage';
import InvoiceApp from '@/components/InvoiceApp';

export const metadata: Metadata = {
  title: 'Invoice | ajemedia services',
  robots: { index: false, follow: false },
};

export default function InvoicePage() {
  return (
    <SubPage wide>
      <InvoiceApp />
    </SubPage>
  );
}
