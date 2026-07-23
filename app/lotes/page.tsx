import type { Metadata } from 'next';
import LotesContent from './LotesContent';

export const metadata: Metadata = {
  title: 'Lotes',
  description: 'Exclusividade, privacidade e personalização à beira-mar.',
};

export default function Page() {
  return <LotesContent />;
}
