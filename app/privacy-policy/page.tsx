import type { Metadata } from 'next';
import PrivacyContent from './PrivacyContent';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Como o Aquiraz Riviera utiliza cookies e trata dados pessoais.',
};

export default function Page() {
  return <PrivacyContent />;
}
