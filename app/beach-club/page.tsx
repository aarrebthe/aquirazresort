import type { Metadata } from 'next';
import { Suspense } from 'react';
import BeachClubContent from './BeachClubContent';

export const metadata: Metadata = {
  title: 'Beach Club',
  description: 'Um refúgio de lazer à beira-mar, para proprietários, hóspedes e convidados.',
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <BeachClubContent />
    </Suspense>
  );
}
