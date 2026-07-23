import type { Metadata } from 'next';
import ResortContent from './ResortContent';

export const metadata: Metadata = {
  title: 'O Resort',
  description: 'Um complexo de turismo, lazer e entretenimento na praia de Marambaia.',
};

export default function Page() {
  return <ResortContent />;
}
