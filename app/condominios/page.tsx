import type { Metadata } from 'next';
import CondominiosContent from './CondominiosContent';

export const metadata: Metadata = {
  title: 'Condomínios',
  description: 'Quatro endereços de alto padrão, todos de frente para o mar.',
};

export default function Page() {
  return <CondominiosContent />;
}
