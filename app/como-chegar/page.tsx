import type { Metadata } from 'next';
import ComoChegarContent from './ComoChegarContent';

export const metadata: Metadata = {
  title: 'Como chegar',
  description: 'O Aquiraz Riviera está a 35 km de Fortaleza, na praia de Marambaia, município de Aquiraz — Ceará.',
};

export default function Page() {
  return <ComoChegarContent />;
}
