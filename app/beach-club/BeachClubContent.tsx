'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { ROUTES } from '@/lib/routes';
import { Reveal } from '@/components/Reveal';

const TAB_KEYS = ['sobre', 'atracoes', 'turmaDaDuna', 'gastronomia', 'espacoFit', 'calendario', 'eventos', 'faq'] as const;
type TabKey = (typeof TAB_KEYS)[number];

export default function BeachClubContent() {
  const { t } = useLang();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [openFaq, setOpenFaq] = useState(0);

  const tabParam = searchParams.get('tab');
  const activeTab: TabKey = TAB_KEYS.includes(tabParam as TabKey) ? (tabParam as TabKey) : 'sobre';

  const setTab = (tab: TabKey) => {
    router.replace(`${ROUTES.beachclub}?tab=${tab}`, { scroll: false });
  };

  return (
    <>
      <section style={{ position: 'relative', height: '56vh', minHeight: 380, overflow: 'hidden' }}>
        <img src={IMAGES.beachClubBanner} alt="Riviera Beach Club" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,26,31,0.4) 0%, rgba(16,26,31,0.65) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 1400, margin: '0 auto', padding: '0 32px 56px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(32px,5vw,54px)', color: '#fff', margin: '0 0 12px' }}>{t.beachClub.heroTitle}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: 0 }}>{t.beachClub.heroSubtitle}</p>
        </div>
      </section>

      <div style={{ position: 'sticky', top: 76, zIndex: 50, background: '#f6f1e7', borderBottom: '1px solid #e6dcc8' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px', display: 'flex', gap: 8, overflowX: 'auto' }}>
          {TAB_KEYS.map((key) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setTab(key)}
                style={{
                  background: 'none', border: 'none', borderBottom: active ? '2px solid #b68a4e' : '2px solid transparent',
                  padding: '18px 16px', fontSize: 14, whiteSpace: 'nowrap', color: active ? '#16232b' : '#8a8070',
                  fontWeight: active ? 500 : 400, cursor: 'pointer',
                }}
              >
                {t.beachClub.tabs[key]}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '72px 32px 120px', minHeight: 420 }}>
        {activeTab === 'sobre' && (
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
            {t.beachClub.sobre.body.map((p, i) => (
              <Reveal key={i} as="p" style={{ fontSize: 16, lineHeight: 1.85, color: '#3a4a44', margin: 0 }}>{p}</Reveal>
            ))}
          </div>
        )}

        {activeTab === 'atracoes' && (
          <>
            <Reveal as="p" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 20, color: '#3a4a44', textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
              {t.beachClub.atracoes.intro}
            </Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
              {t.beachClub.atracoes.items.map((a) => (
                <Reveal key={a.name} style={{ padding: 28, background: '#fff', borderRadius: 4 }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, color: '#16232b', margin: '0 0 10px', fontWeight: 500 }}>{a.name}</h3>
                  <p style={{ fontSize: 14, color: '#5c6a63', lineHeight: 1.7, margin: 0 }}>{a.body}</p>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {activeTab === 'turmaDaDuna' && (
          <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
            <Reveal as="p" style={{ fontSize: 17, lineHeight: 1.85, color: '#3a4a44' }}>{t.beachClub.turmaDaDuna.body}</Reveal>
          </div>
        )}

        {activeTab === 'gastronomia' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            {t.beachClub.gastronomia.venues.map((v) => (
              <Reveal key={v.name} style={{ padding: 36, background: '#fff', borderRadius: 4 }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#16232b', margin: '0 0 14px', fontWeight: 500 }}>{v.name}</h3>
                <p style={{ fontSize: 15, color: '#5c6a63', lineHeight: 1.75, margin: 0 }}>{v.body}</p>
              </Reveal>
            ))}
          </div>
        )}

        {activeTab === 'espacoFit' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <Reveal style={{ height: 340, borderRadius: 4, overflow: 'hidden' }}>
              <img src={IMAGES.espacoFit} alt="EspaçoFit" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Reveal>
            <Reveal>
              <p style={{ fontSize: 15.5, lineHeight: 1.8, color: '#3a4a44', margin: '0 0 20px' }}>{t.beachClub.espacoFit.body}</p>
              <p style={{ fontSize: 13.5, color: '#8a8070', letterSpacing: '0.02em', margin: 0 }}>{t.beachClub.espacoFit.hours}</p>
            </Reveal>
          </div>
        )}

        {activeTab === 'calendario' && (
          <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
            <Reveal as="p" style={{ fontSize: 16, lineHeight: 1.8, color: '#3a4a44' }}>{t.beachClub.calendario.note}</Reveal>
          </div>
        )}

        {activeTab === 'eventos' && (
          <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
            <Reveal as="p" style={{ fontSize: 16, lineHeight: 1.8, color: '#3a4a44', margin: '0 0 28px' }}>{t.beachClub.eventosNote.body}</Reveal>
            <Reveal as={Link} href={ROUTES.eventos} style={{ display: 'inline-block', background: '#16232b', color: '#fff', border: 'none', padding: '14px 30px', borderRadius: 2, fontSize: 14, cursor: 'pointer' }}>
              {t.beachClub.eventosNote.cta} →
            </Reveal>
          </div>
        )}

        {activeTab === 'faq' && (
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            {t.beachClub.faq.items.map((item, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={item.q} style={{ borderBottom: '1px solid #e6dcc8' }}>
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', padding: '22px 4px', cursor: 'pointer', textAlign: 'left' }}
                  >
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: 17, color: '#16232b' }}>{item.q}</span>
                    <span style={{ fontSize: 20, color: '#b68a4e' }}>{open ? '−' : '+'}</span>
                  </button>
                  <div style={{ maxHeight: open ? 400 : 0, opacity: open ? 1 : 0, overflow: 'hidden', transition: 'max-height 400ms ease, opacity 400ms ease' }}>
                    <p style={{ fontSize: 14.5, lineHeight: 1.75, color: '#5c6a63', margin: '0 0 22px', padding: '0 4px' }}>{item.a}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
