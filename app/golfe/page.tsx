import type { Metadata } from 'next';
import GolfeContent from './GolfeContent';

export const metadata: Metadata = {
  title: 'Campo de Golfe',
  description: 'Um campo de padrão universal, projetado por Donald Steel.',
};

export default function Page() {
  return <GolfeContent />;
}
