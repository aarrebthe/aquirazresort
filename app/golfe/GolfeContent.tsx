'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { Reveal } from '@/components/Reveal';
import { useCounters, formatNumber } from '@/lib/useCounters';
import { useDotRotator, Dots } from '@/components/DotRotator';

export default function GolfeContent() {
  const { t } = useLang();
  const [holes, hectares, yards, range] = useCounters([18, 90, 6975, 325]);
  const statFormatted = [holes, formatNumber(hectares), formatNumber(yards), range];
  const testimonialRotator = useDotRotator(t.golfe.testimonials.length, 6500);
  const testimonial = t.golfe.testimonials[testimonialRotator.index];

  return (
    <>
      <section style={{ position: 'relative', height: '64vh', minHeight: 440, overflow: 'hidden' }}>
        <img src={IMAGES.golf1} alt="Campo de Golfe" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.35) 0%, rgba(16,26,31,0.62) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 64px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(34px,5vw,58px)', color: '#fff', margin: '0 0 14px' }}>{t.golfe.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.golfe.heroSubtitle}</p>
        </div>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '80px 32px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
        {t.golfe.stats.map((stat, i) => (
          <Reveal key={stat.label} style={{ textAlign: 'center', padding: '24px 16px', borderLeft: '1px solid #e0d5bd', borderRight: i === 3 ? '1px solid #e0d5bd' : undefined }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 36, color: '#16232b' }}>{statFormatted[i]}{stat.suffix}</div>
            <div style={{ fontSize: 12.5, color: '#8a8070', marginTop: 8 }}>{stat.label}</div>
          </Reveal>
        ))}
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
        <Reveal>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, color: '#16232b', margin: '0 0 18px' }}>{t.golfe.description.title}</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.8, color: '#5c6a63', margin: 0 }}>{t.golfe.description.body}</p>
        </Reveal>
        <Reveal style={{ height: 340, borderRadius: 4, overflow: 'hidden' }}>
          <img src={IMAGES.golfMap} alt="Mapa do campo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
      </section>

      <section style={{ background: '#efe6d3', padding: '90px 32px' }}>
        <Reveal style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 26, color: '#16232b', margin: '0 0 16px' }}>{t.golfe.club.title}</h2>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: '#5c6a63', margin: 0 }}>{t.golfe.club.body}</p>
        </Reveal>
      </section>

      <section style={{ maxWidth: 900, margin: '0 auto', padding: '100px 32px', textAlign: 'center' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 26, color: '#16232b', margin: '0 0 48px' }}>{t.golfe.testimonialsTitle}</Reveal>
        <div style={{ minHeight: 160, position: 'relative' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 20, lineHeight: 1.7, color: '#3a4a44', margin: '0 0 20px' }}>&ldquo;{testimonial.quote}&rdquo;</p>
            <div style={{ fontSize: 14, color: '#16232b', fontWeight: 500 }}>{testimonial.name}</div>
            <div style={{ fontSize: 12.5, color: '#8a8070' }}>{testimonial.role}</div>
          </div>
        </div>
        <Dots count={t.golfe.testimonials.length} index={testimonialRotator.index} onSelect={testimonialRotator.setIndex} ariaLabel="Depoimento" />
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
        <Reveal style={{ height: 340, borderRadius: 4, overflow: 'hidden' }}>
          <img src={IMAGES.clubhouse} alt="Restaurante Club House" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
        <Reveal>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, color: '#16232b', margin: '0 0 18px' }}>{t.golfe.restaurant.title}</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.8, color: '#5c6a63', margin: 0 }}>{t.golfe.restaurant.body}</p>
        </Reveal>
      </section>

      <section style={{ background: '#16232b', padding: '90px 32px', textAlign: 'center' }}>
        <Reveal style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 26, color: '#fff', margin: '0 0 16px' }}>{t.golfe.membership.title}</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', margin: '0 0 24px' }}>{t.golfe.membership.body}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
            {t.golfe.membership.phones.map((ph) => (
              <span key={ph} style={{ fontSize: 15, color: '#e8c98a' }}>{ph}</span>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
