'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { ROUTES, EXTERNAL_LINKS } from '@/lib/routes';
import { Reveal } from '@/components/Reveal';
import { useCounters, formatNumber } from '@/lib/useCounters';

export default function ResortContent() {
  const { t } = useLang();
  const [ha, meters, reserveHa, condoCount] = useCounters([285, 1800, 58, 4]);
  const statFormatted = [formatNumber(ha), formatNumber(meters), formatNumber(reserveHa), condoCount];

  const routeByView: Record<string, string> = {
    condominios: ROUTES.condominios, golfe: ROUTES.golfe, beachclub: ROUTES.beachclub, hotel: ROUTES.hotel,
  };

  return (
    <>
      <section style={{ position: 'relative', height: '64vh', minHeight: 420, overflow: 'hidden' }}>
        <img src={IMAGES.resort1} alt="O Resort" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.35) 0%, rgba(16,26,31,0.6) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 64px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(34px,5vw,58px)', color: '#fff', margin: '0 0 14px' }}>{t.resort.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.resort.heroSubtitle}</p>
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: '0 auto', padding: '100px 32px 60px', textAlign: 'center' }}>
        <Reveal as="p" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 22, lineHeight: 1.6, color: '#3a4a44', margin: 0 }}>{t.resort.intro}</Reveal>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '40px 32px 100px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
        {t.resort.stats.map((stat, i) => (
          <Reveal key={stat.label} style={{ textAlign: 'center', padding: '32px 16px', borderLeft: '1px solid #e0d5bd', borderRight: i === 3 ? '1px solid #e0d5bd' : undefined }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 38, color: '#16232b' }}>{statFormatted[i]}{stat.suffix}</div>
            <div style={{ fontSize: 12.5, color: '#8a8070', marginTop: 8, letterSpacing: '0.03em' }}>{stat.label}</div>
          </Reveal>
        ))}
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        <Reveal>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 30, color: '#16232b', margin: '0 0 18px' }}>{t.resort.sport.title}</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: '#5c6a63', margin: 0 }}>{t.resort.sport.body}</p>
        </Reveal>
        <Reveal style={{ height: 360, borderRadius: 4, overflow: 'hidden' }}>
          <img src={IMAGES.resort2} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        <Reveal style={{ height: 360, borderRadius: 4, overflow: 'hidden', order: 1 }}>
          <img src={IMAGES.resort3} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
        <Reveal style={{ order: 2 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 30, color: '#16232b', margin: '0 0 18px' }}>{t.resort.ecological.title}</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: '#5c6a63', margin: '0 0 20px' }}>{t.resort.ecological.body}</p>
          <a href={EXTERNAL_LINKS.faunaFloraPdf} target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, borderBottom: '1px solid #3c7a7e', paddingBottom: 2 }}>{t.resort.ecological.link} →</a>
        </Reveal>
      </section>

      <section style={{ background: '#16232b', padding: '100px 32px' }}>
        <Reveal style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, color: '#fff', margin: '0 0 20px' }}>{t.resort.developers.title}</h2>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(255,255,255,0.75)', margin: '0 0 44px' }}>{t.resort.developers.body}</p>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 48, flexWrap: 'wrap' }}>
            <img src={IMAGES.logoDibra} alt="Dibra" style={{ height: 34, filter: 'brightness(0) invert(1)', opacity: 0.85 }} />
            <img src={IMAGES.logoDomPedro} alt="Dom Pedro Hotels" style={{ height: 34, filter: 'brightness(0) invert(1)', opacity: 0.85 }} />
            <img src={IMAGES.logoSolverde} alt="Solverde" style={{ height: 34, filter: 'brightness(0) invert(1)', opacity: 0.85 }} />
            <img src={IMAGES.logoCeara} alt="Ceará Investment Fund" style={{ height: 34, filter: 'brightness(0) invert(1)', opacity: 0.85 }} />
          </div>
        </Reveal>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '100px 32px' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, color: '#16232b', margin: '0 0 40px', textAlign: 'center' }}>{t.resort.seeAlsoTitle}</Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
          {t.resort.seeAlso.map((item) => (
            <Reveal key={item.view} as={Link} href={routeByView[item.view] ?? ROUTES.home} style={{
              background: '#efe6d3', border: 'none', borderRadius: 4, padding: '32px 20px', cursor: 'pointer',
              fontFamily: 'var(--font-serif)', fontSize: 18, color: '#16232b', display: 'block', textAlign: 'center',
            }}>
              {item.label} →
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
