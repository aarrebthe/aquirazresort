'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { Reveal } from '@/components/Reveal';

export default function ComoChegarContent() {
  const { t } = useLang();

  return (
    <section style={{ maxWidth: 800, margin: '0 auto', padding: '160px 32px 120px', textAlign: 'center' }}>
      <Reveal as="h1" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 38, color: '#16232b', margin: '0 0 20px' }}>{t.comoChegar.title}</Reveal>
      <Reveal as="p" style={{ fontSize: 16, color: '#5c6a63', lineHeight: 1.8, margin: '0 0 24px' }}>{t.comoChegar.body}</Reveal>
      <Reveal as="p" style={{ fontSize: 15, color: '#3a4a44' }}>{t.comoChegar.address}</Reveal>
    </section>
  );
}
