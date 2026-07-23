import type { Metadata } from 'next';
import ContatosContent from './ContatosContent';

export const metadata: Metadata = {
  title: 'Contatos',
  description: 'Nossa equipe está à disposição para receber suas dúvidas, solicitações comerciais e visitas.',
};

export default function Page() {
  return <ContatosContent />;
}
