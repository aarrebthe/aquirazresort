'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { ROUTES } from '@/lib/routes';
import { Reveal } from '@/components/Reveal';
import { useCounters, formatNumber } from '@/lib/useCounters';
import { useDotRotator, Dots } from '@/components/DotRotator';
import Link from 'next/link';

export default function HomeContent() {
  const { t } = useLang();
  const [frenteMar, condos] = useCounters([1800, 4]);
  const press = useDotRotator(t.home.press.length, 5500);
  const currentPress = t.home.press[press.index];

  const condosList = t.condominios.list.map((c) => ({
    ...c,
    image: IMAGES[(c.id + '1') as keyof typeof IMAGES],
  }));

  return (
    <>
      <section style={{ position: 'relative', height: '100vh', minHeight: 640, overflow: 'hidden' }}>
        <img src={IMAGES.heroHome} alt="Piscina do Aquiraz Riviera, com palmeiras" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.45) 0%, rgba(16,26,31,0.25) 45%, rgba(16,26,31,0.65) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 72px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(38px,6vw,76px)', lineHeight: 1.08, color: '#fff', margin: '0 0 20px', letterSpacing: '-0.01em' }}>
            {t.home.heroTitle1}<br />{t.home.heroTitle2}
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,0.88)', maxWidth: 560, margin: '0 0 40px', fontWeight: 300 }}>{t.home.heroSubtitle}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: 28 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, color: '#fff' }}>{formatNumber(frenteMar)}m</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em', marginTop: 4 }}>{t.home.credibility[0].label}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, color: '#fff' }}>{condos}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em', marginTop: 4 }}>{t.home.credibility[1].label}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, color: '#fff' }}>{t.home.credibility[2].value}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em', marginTop: 4 }}>{t.home.credibility[2].label}</div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '120px 32px' }}>
        <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(26px,3.4vw,40px)', color: '#16232b', margin: '0 0 56px', textAlign: 'center' }}>
          {t.home.worldsTitle}
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <Reveal style={{ position: 'relative', borderRadius: 4, overflow: 'hidden', minHeight: 480, display: 'flex', alignItems: 'flex-end' }}>
            <img src={IMAGES.resort1} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(22,35,43,0) 30%, rgba(22,35,43,0.82) 100%)' }} />
            <div style={{ position: 'relative', zIndex: 1, padding: 40, color: '#fff' }}>
              <div style={{ fontSize: 12.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e8c98a', marginBottom: 14 }}>{t.home.resortWorld.tag}</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, margin: '0 0 14px' }}>{t.home.resortWorld.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.85)', maxWidth: 420, margin: '0 0 24px' }}>{t.home.resortWorld.body}</p>
              <Link href={ROUTES.resort} style={{ display: 'inline-block', background: 'none', border: '1px solid rgba(255,255,255,0.6)', color: '#fff', padding: '12px 24px', borderRadius: 2, fontSize: 13.5, letterSpacing: '0.04em' }}>
                {t.home.resortWorld.cta} →
              </Link>
            </div>
          </Reveal>
          <Reveal style={{ position: 'relative', borderRadius: 4, overflow: 'hidden', minHeight: 480, display: 'flex', alignItems: 'flex-end' }}>
            <img src={IMAGES.beachway1} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(22,35,43,0) 30%, rgba(22,35,43,0.82) 100%)' }} />
            <div style={{ position: 'relative', zIndex: 1, padding: 40, color: '#fff' }}>
              <div style={{ fontSize: 12.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e8c98a', marginBottom: 14 }}>{t.home.investWorld.tag}</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, margin: '0 0 14px' }}>{t.home.investWorld.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.85)', maxWidth: 420, margin: '0 0 24px' }}>{t.home.investWorld.body}</p>
              <Link href={ROUTES.condominios} style={{ display: 'inline-block', background: 'none', border: '1px solid rgba(255,255,255,0.6)', color: '#fff', padding: '12px 24px', borderRadius: 2, fontSize: 13.5, letterSpacing: '0.04em' }}>
                {t.home.investWorld.cta} →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: '0 0 120px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
          <Reveal>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(24px,3vw,36px)', color: '#16232b', margin: '0 0 8px' }}>{t.home.condosTeaser.title}</h2>
            <p style={{ fontSize: 15, color: '#5c6a63', margin: 0 }}>{t.home.condosTeaser.subtitle}</p>
          </Reveal>
        </div>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', gap: 20, overflowX: 'auto', padding: '4px 32px 20px', scrollSnapType: 'x mandatory' }}>
          {condosList.map((condo, i) => (
            <Reveal key={condo.id} as={Link} href={`${ROUTES.condominios}#${condo.id}`} style={{
              scrollSnapAlign: 'start', flex: '0 0 340px', cursor: 'pointer', background: '#fff', borderRadius: 4,
              overflow: 'hidden', boxShadow: '0 10px 30px rgba(22,35,43,0.06)', display: 'block',
            }}>
              <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                <img src={condo.image} alt={condo.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(255,255,255,0.9)', color: '#16232b', fontFamily: 'var(--font-serif)', fontSize: 13, padding: '4px 10px', borderRadius: 20 }}>{i + 1}</div>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, color: '#16232b', margin: '0 0 8px', fontWeight: 500 }}>{condo.name}</h3>
                <p style={{ fontSize: 13, color: '#8a8070', margin: 0 }}>{condo.tagline}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px 120px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
        <Reveal as={Link} href={ROUTES.golfe} style={{ cursor: 'pointer', display: 'block' }}>
          <div style={{ height: 280, borderRadius: 4, overflow: 'hidden', marginBottom: 20 }}><img src={IMAGES.golf1} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
          <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b68a4e', marginBottom: 10 }}>{t.home.golfTeaser.tag}</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: '#16232b', margin: '0 0 10px', fontWeight: 500 }}>{t.home.golfTeaser.title}</h3>
          <p style={{ fontSize: 14, color: '#5c6a63', lineHeight: 1.6, margin: 0 }}>{t.home.golfTeaser.body}</p>
        </Reveal>
        <Reveal as={Link} href={ROUTES.beachclub} style={{ cursor: 'pointer', display: 'block' }}>
          <div style={{ height: 280, borderRadius: 4, overflow: 'hidden', marginBottom: 20 }}><img src={IMAGES.beachClubBanner} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
          <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b68a4e', marginBottom: 10 }}>{t.home.beachClubTeaser.tag}</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: '#16232b', margin: '0 0 10px', fontWeight: 500 }}>{t.home.beachClubTeaser.title}</h3>
          <p style={{ fontSize: 14, color: '#5c6a63', lineHeight: 1.6, margin: 0 }}>{t.home.beachClubTeaser.body}</p>
        </Reveal>
        <Reveal as={Link} href={ROUTES.hotel} style={{ cursor: 'pointer', display: 'block' }}>
          <div style={{ height: 280, borderRadius: 4, overflow: 'hidden', marginBottom: 20 }}><img src={IMAGES.hotelHero} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
          <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b68a4e', marginBottom: 10 }}>{t.home.hotelTeaser.tag}</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: '#16232b', margin: '0 0 10px', fontWeight: 500 }}>{t.home.hotelTeaser.title}</h3>
          <p style={{ fontSize: 14, color: '#5c6a63', lineHeight: 1.6, margin: 0 }}>{t.home.hotelTeaser.body}</p>
        </Reveal>
      </section>

      <section style={{ background: '#efe6d3', padding: '100px 32px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
          <Reveal as="h2" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 28, color: '#16232b', margin: '0 0 48px' }}>{t.home.pressTitle}</Reveal>
          <Reveal style={{ minHeight: 150 }}>
            <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b68a4e', marginBottom: 16 }}>{currentPress.tag}</div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: '#16232b', margin: '0 0 16px', fontWeight: 500 }}>{currentPress.title}</h3>
            <p style={{ fontSize: 15, color: '#5c6a63', lineHeight: 1.7, maxWidth: 600, margin: '0 auto' }}>{currentPress.excerpt}</p>
          </Reveal>
          <Dots count={t.home.press.length} index={press.index} onSelect={press.setIndex} ariaLabel="Notícia" />
        </div>
      </section>
    </>
  );
}
