'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { ROUTES } from '@/lib/routes';
import { Reveal } from '@/components/Reveal';

export default function CondominiosContent() {
  const { t } = useLang();

  return (
    <>
      <section style={{ position: 'relative', height: '52vh', minHeight: 360, overflow: 'hidden' }}>
        <img src={IMAGES.manhattan1} alt="Condomínios" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.35) 0%, rgba(16,26,31,0.65) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 56px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(32px,5vw,54px)', color: '#fff', margin: '0 0 12px' }}>{t.condominios.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.condominios.heroSubtitle}</p>
        </div>
      </section>

      {t.condominios.list.map((condo) => {
        const image = IMAGES[(condo.id + '1') as keyof typeof IMAGES];
        const image2 = IMAGES[(condo.id + '2') as keyof typeof IMAGES];
        return (
          <section key={condo.id} id={`condo-${condo.id}`} style={{ maxWidth: 1400, margin: '0 auto', padding: '96px 32px', borderBottom: '1px solid #e6dcc8', scrollMarginTop: 96 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
              <Reveal>
                <div style={{ fontSize: 12.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b68a4e', marginBottom: 14 }}>{condo.tagline}</div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 32, color: '#16232b', margin: '0 0 20px' }}>{condo.name}</h2>
                <p style={{ fontSize: 15.5, lineHeight: 1.8, color: '#5c6a63', margin: '0 0 28px' }}>{condo.body}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
                  {condo.amenities.map((am) => (
                    <span key={am} style={{ fontSize: 13, color: '#3a4a44', background: '#efe6d3', padding: '8px 14px', borderRadius: 20 }}>{am}</span>
                  ))}
                </div>
                <Link href={ROUTES.contatos} style={{ display: 'inline-block', background: '#16232b', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: 2, fontSize: 14, cursor: 'pointer' }}>
                  {t.common.faleConosco} →
                </Link>
              </Reveal>
              <Reveal style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, height: 440 }}>
                <div style={{ borderRadius: 4, overflow: 'hidden' }}><img src={image} alt={condo.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div style={{ borderRadius: 4, overflow: 'hidden', marginTop: 48 }}><img src={image2} alt={condo.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section style={{ background: '#16232b', padding: '100px 32px', textAlign: 'center' }}>
        <Reveal style={{ maxWidth: 640, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, color: '#fff', margin: '0 0 16px' }}>{t.condominios.lotesTeaser.title}</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, margin: '0 0 32px' }}>{t.condominios.lotesTeaser.body}</p>
          <Link href={ROUTES.lotes} style={{ display: 'inline-block', background: 'none', border: '1px solid rgba(255,255,255,0.6)', color: '#fff', padding: '14px 28px', borderRadius: 2, fontSize: 14, cursor: 'pointer' }}>
            {t.condominios.lotesTeaser.cta} →
          </Link>
        </Reveal>
      </section>
    </>
  );
}
