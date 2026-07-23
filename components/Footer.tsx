'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '@/lib/i18n/LanguageProvider';
import { IMAGES } from '@/lib/images';
import { ROUTES, EXTERNAL_LINKS } from '@/lib/routes';

export function Footer() {
  const { t } = useLang();
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);

  const legalRoutes: Record<string, string> = { contatos: ROUTES.contatos, privacy: ROUTES.privacy, comochegar: ROUTES.comochegar };

  return (
    <footer style={{ background: '#efe6d3', borderTop: '1px solid #e0d5bd' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '80px 32px 40px', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
          <img src={IMAGES.logo} alt="Aquiraz Riviera" style={{ height: 42, marginBottom: 20 }} />
          <p style={{ fontSize: 13.5, color: '#8a8070', lineHeight: 1.7, maxWidth: 280, margin: 0 }}>
            Praia de Marambaia, Aquiraz — Ceará. 35 km de Fortaleza.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <FooterLink href={ROUTES.resort}>{t.nav.resort}</FooterLink>
          <FooterLink href={ROUTES.beachclub}>{t.nav.beachClub}</FooterLink>
          <FooterLink href={ROUTES.golfe}>{t.nav.golfe}</FooterLink>
          <FooterLink href={ROUTES.hotel}>{t.nav.hotel}</FooterLink>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <FooterLink href={ROUTES.condominios}>{t.nav.condominios}</FooterLink>
          <FooterLink href={ROUTES.lotes}>{t.nav.lotes}</FooterLink>
          <FooterLink href={ROUTES.eventos}>{t.nav.eventos}</FooterLink>
          <a href={EXTERNAL_LINKS.condominoArea} target="_blank" rel="noopener noreferrer" style={{ textAlign: 'left', fontSize: 14, color: '#3a4a44' }}>
            {t.footer.condominoLabel} ↗
          </a>
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 17, color: '#16232b', margin: '0 0 12px', fontWeight: 500 }}>{t.footer.vipTitle}</h3>
          {vipSubmitted ? (
            <p style={{ fontSize: 13.5, color: '#3c7a7e' }}>{t.home.vip.success}</p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (vipEmail) { setVipSubmitted(true); setVipEmail(''); } }}
              style={{ display: 'flex', gap: 0, borderBottom: '1px solid #8a8070', paddingBottom: 8 }}
            >
              <input
                type="email" required value={vipEmail} onChange={(e) => setVipEmail(e.target.value)}
                placeholder={t.footer.vipPlaceholder}
                style={{ flex: 1, border: 'none', background: 'none', fontSize: 14, color: '#16232b', outline: 'none', fontFamily: 'var(--font-sans)' }}
              />
              <button type="submit" style={{ background: 'none', border: 'none', color: '#b68a4e', fontSize: 13.5, cursor: 'pointer', padding: 0 }}>
                {t.footer.vipButton} →
              </button>
            </form>
          )}
          <div style={{ marginTop: 28 }}>
            <div style={{ fontSize: 12.5, color: '#8a8070', marginBottom: 12 }}>{t.footer.social}</div>
            <div style={{ display: 'flex', gap: 14 }}>
              <a href={EXTERNAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: '1px solid #c9bda3',
                borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 13, color: '#3a4a44',
              }}>f</a>
              <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: '1px solid #c9bda3',
                borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 13, color: '#3a4a44',
              }}>IG</a>
            </div>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 32px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, flexWrap: 'wrap', borderTop: '1px solid #e0d5bd' }}>
        <img src={IMAGES.logoDibra} alt="Dibra" style={{ height: 26, opacity: 0.7 }} />
        <img src={IMAGES.logoDomPedro} alt="Dom Pedro Hotels" style={{ height: 26, opacity: 0.7 }} />
        <img src={IMAGES.logoSolverde} alt="Solverde" style={{ height: 26, opacity: 0.7 }} />
        <img src={IMAGES.logoCeara} alt="Ceará Investment Fund" style={{ height: 26, opacity: 0.7 }} />
      </div>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '20px 32px 36px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, borderTop: '1px solid #e0d5bd' }}>
        <span style={{ fontSize: 12, color: '#8a8070' }}>{t.footer.copyright}</span>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {t.footer.legal.map((l) => (
            <Link key={l.view} href={legalRoutes[l.view] ?? ROUTES.home} style={{ background: 'none', border: 'none', padding: 0, fontSize: 12, color: '#8a8070', cursor: 'pointer' }}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} style={{ textAlign: 'left', background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#3a4a44', cursor: 'pointer' }}>
      {children}
    </Link>
  );
}
