'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { EXTERNAL_LINKS } from '@/lib/routes';
import { Reveal } from '@/components/Reveal';

export default function HotelContent() {
  const { t } = useLang();

  return (
    <>
      <section style={{ position: 'relative', height: '64vh', minHeight: 440, overflow: 'hidden' }}>
        <img src={IMAGES.hotelHero} alt="Dom Pedro Laguna" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.35) 0%, rgba(16,26,31,0.62) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 64px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(34px,5vw,58px)', color: '#fff', margin: '0 0 14px' }}>{t.hotel.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.hotel.heroSubtitle}</p>
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: '0 auto', padding: '100px 32px 70px', textAlign: 'center' }}>
        <Reveal as="p" style={{ fontSize: 17, lineHeight: 1.85, color: '#3a4a44', margin: 0 }}>{t.hotel.about}</Reveal>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 100px' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 26, color: '#16232b', margin: '0 0 32px', textAlign: 'center' }}>{t.hotel.amenitiesTitle}</Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {t.hotel.amenities.map((am) => (
            <Reveal key={am} style={{ background: '#efe6d3', padding: 22, borderRadius: 4, fontSize: 14, color: '#3a4a44', textAlign: 'center' }}>{am}</Reveal>
          ))}
        </div>
      </section>

      <section style={{ background: '#efe6d3', padding: '90px 32px' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 26, color: '#16232b', margin: '0 0 40px', textAlign: 'center' }}>{t.hotel.diningTitle}</Reveal>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
          {t.hotel.dining.map((d) => (
            <Reveal key={d.name} style={{ background: '#fff', padding: 30, borderRadius: 4 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, color: '#16232b', margin: '0 0 10px', fontWeight: 500 }}>{d.name}</h3>
              <p style={{ fontSize: 14, color: '#5c6a63', lineHeight: 1.6, margin: 0 }}>{d.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: '0 auto', padding: '100px 32px', textAlign: 'center' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 26, color: '#16232b', margin: '0 0 16px' }}>{t.hotel.events.title}</Reveal>
        <Reveal as="p" style={{ fontSize: 15, lineHeight: 1.8, color: '#5c6a63', margin: 0 }}>{t.hotel.events.body}</Reveal>
      </section>

      <section style={{ background: '#16232b', padding: '90px 32px', textAlign: 'center' }}>
        <Reveal style={{ maxWidth: 600, margin: '0 auto' }}>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', margin: '0 0 24px' }}>{t.hotel.cta.phone} · {t.hotel.cta.email}</p>
          <a href={EXTERNAL_LINKS.hotelWebsite} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-block', background: 'none', border: '1px solid rgba(255,255,255,0.6)', color: '#fff',
            padding: '14px 28px', borderRadius: 2, fontSize: 14, cursor: 'pointer',
          }}>
            {t.hotel.cta.website} ↗
          </a>
        </Reveal>
      </section>
    </>
  );
}
