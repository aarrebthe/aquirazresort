'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { Reveal } from '@/components/Reveal';

export default function ContatosContent() {
  const { t } = useLang();

  return (
    <section style={{ maxWidth: 800, margin: '0 auto', padding: '160px 32px 120px', textAlign: 'center' }}>
      <Reveal as="h1" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 38, color: '#16232b', margin: '0 0 20px' }}>{t.contatos.title}</Reveal>
      <Reveal as="p" style={{ fontSize: 16, color: '#5c6a63', lineHeight: 1.8, margin: '0 0 40px' }}>{t.contatos.body}</Reveal>
      <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, color: '#3a4a44' }}>
        <span>{t.contatos.address}</span>
        <span>{t.contatos.phone}</span>
        <span>{t.contatos.email}</span>
      </Reveal>
    </section>
  );
}
