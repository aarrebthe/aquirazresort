import type { Metadata } from 'next';
import EventosContent from './EventosContent';

export const metadata: Metadata = {
  title: 'Eventos',
  description: 'Cenários memoráveis à beira-mar, para celebrações corporativas e sociais.',
};

export default function Page() {
  return <EventosContent />;
}
