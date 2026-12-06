import type { Metadata } from 'next';
import { canonicalUrl } from '@/lib/site-url';

const title = 'Atrellis Design & Build Partnership Proposal | Movara';
const description = 'See Movara’s digital growth proposal for Atrellis Design & Build, including lead generation, WhatsApp automation, and search visibility.';
const url = canonicalUrl('/atrellis');

export const metadata: Metadata = {
  title,
  description,
  alternates: url ? { canonical: url } : undefined,
  openGraph: {
    type: 'website',
    title,
    description,
    url,
    locale: 'en_SG',
  },
  twitter: { card: 'summary', title, description },
};

export default function AtrellisLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        body { background: #F1F5F9 !important; }
        .bg-elements { display: none !important; }
        main { display: block !important; }
      `}</style>
      {children}
    </>
  );
}
