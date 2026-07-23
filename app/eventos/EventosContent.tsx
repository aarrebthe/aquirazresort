'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { Reveal } from '@/components/Reveal';

export default function EventosContent() {
  const { t } = useLang();

  return (
    <>
      <section style={{ position: 'relative', height: '56vh', minHeight: 380, overflow: 'hidden' }}>
        <img src={IMAGES.resort3} alt="Eventos" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.35) 0%, rgba(16,26,31,0.65) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 56px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(32px,5vw,54px)', color: '#fff', margin: '0 0 12px' }}>{t.eventos.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.eventos.heroSubtitle}</p>
        </div>
      </section>
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '90px 32px 60px', textAlign: 'center' }}>
        <Reveal as="p" style={{ fontSize: 16, lineHeight: 1.8, color: '#3a4a44', margin: 0 }}>{t.eventos.intro}</Reveal>
      </section>
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 100px' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 24, color: '#16232b', margin: '0 0 32px', textAlign: 'center' }}>{t.eventos.typesTitle}</Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, maxWidth: 800, margin: '0 auto' }}>
          {t.eventos.types.map((ty) => (
            <Reveal key={ty} style={{ background: '#efe6d3', padding: 22, borderRadius: 4, fontSize: 14.5, color: '#3a4a44', textAlign: 'center' }}>{ty}</Reveal>
          ))}
        </div>
      </section>
      <section style={{ background: '#16232b', padding: '90px 32px', textAlign: 'center' }}>
        <Reveal style={{ maxWidth: 600, margin: '0 auto' }}>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)' }}>{t.eventos.contact.phone} · {t.eventos.contact.whatsapp} · {t.eventos.contact.email}</p>
        </Reveal>
      </section>
    </>
  );
}
