'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { Reveal } from '@/components/Reveal';

export default function PrivacyContent() {
  const { t } = useLang();

  return (
    <section style={{ maxWidth: 760, margin: '0 auto', padding: '160px 32px 120px' }}>
      <Reveal as="h1" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 38, color: '#16232b', margin: '0 0 32px', textAlign: 'center' }}>{t.privacy.title}</Reveal>
      {t.privacy.body.map((p, i) => (
        <Reveal key={i} as="p" style={{ fontSize: 15.5, lineHeight: 1.85, color: '#5c6a63', margin: '0 0 20px' }}>{p}</Reveal>
      ))}
    </section>
  );
}
