'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { EXTERNAL_LINKS } from '@/lib/routes';
import { Reveal } from '@/components/Reveal';

export default function LotesContent() {
  const { t } = useLang();

  return (
    <>
      <section style={{ position: 'relative', height: '64vh', minHeight: 440, overflow: 'hidden' }}>
        <img src={IMAGES.lotes1} alt="Lotes" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.35) 0%, rgba(16,26,31,0.62) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 64px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(34px,5vw,58px)', color: '#fff', margin: '0 0 14px' }}>{t.lotes.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.lotes.heroSubtitle}</p>
        </div>
      </section>
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '100px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
        <Reveal>
          <p style={{ fontSize: 16, lineHeight: 1.85, color: '#3a4a44', margin: '0 0 32px' }}>{t.lotes.body}</p>
          <a href={EXTERNAL_LINKS.lotesPartner} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-block', background: '#16232b', color: '#fff', border: 'none', padding: '15px 30px',
            borderRadius: 2, fontSize: 14.5, cursor: 'pointer', marginBottom: 14,
          }}>
            {t.lotes.ctaLabel} ↗
          </a>
          <p style={{ fontSize: 12.5, color: '#8a8070', margin: 0 }}>{t.lotes.externalNote}</p>
        </Reveal>
        <Reveal style={{ height: 400, borderRadius: 4, overflow: 'hidden' }}>
          <img src={IMAGES.lotes2} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
      </section>
    </>
  );
}
