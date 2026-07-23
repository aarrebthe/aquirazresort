'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLang } from '@/lib/i18n/LanguageProvider';
import { LANGS, LANG_LABELS, LANG_NAMES, type Lang } from '@/lib/i18n/dictionaries';
import { IMAGES } from '@/lib/images';
import { ROUTES, EXTERNAL_LINKS } from '@/lib/routes';
import { MobileMenu } from './MobileMenu';

const BEACH_CLUB_TAB_KEYS = ['sobre', 'atracoes', 'turmaDaDuna', 'gastronomia', 'espacoFit', 'calendario', 'eventos', 'faq'] as const;
const CONDO_KEYS = ['portofino', 'manhattan', 'beachplace', 'beachway'] as const;

export function Header() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const [navSolid, setNavSolid] = useState(false);
  const [navHoverKey, setNavHoverKey] = useState<string | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close transient menus whenever the route changes
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
    setNavHoverKey(null);
  }, [pathname]);

  const isTransparent = isHome && !navSolid;
  const headerBg = isTransparent ? 'rgba(246,241,231,0)' : 'rgba(246,241,231,0.92)';
  const headerShadow = isTransparent ? 'none' : '0 8px 30px rgba(22,35,43,0.08)';
  const headerTextColor = isTransparent ? '#ffffff' : '#16232b';
  const logoFilter = isTransparent ? 'brightness(0) invert(1)' : 'none';
  const langBorderColor = isTransparent ? 'rgba(255,255,255,0.5)' : '#c9bda3';

  const navDefs = [
    { key: 'resort', label: t.nav.resort, href: ROUTES.resort, active: pathname === ROUTES.resort },
    {
      key: 'beachClub', label: t.nav.beachClub, href: ROUTES.beachclub, active: pathname === ROUTES.beachclub,
      subItems: [
        ...BEACH_CLUB_TAB_KEYS.map((k) => ({ key: k, label: t.nav.beachClubItems[k], href: `${ROUTES.beachclub}?tab=${k}`, external: false })),
        { key: 'socios', label: t.nav.beachClubItems.socios, href: EXTERNAL_LINKS.socios, external: true },
      ],
    },
    {
      key: 'condominios', label: t.nav.condominios, href: ROUTES.condominios, active: pathname === ROUTES.condominios,
      subItems: CONDO_KEYS.map((k) => ({ key: k, label: t.nav.condoItems[k], href: `${ROUTES.condominios}#${k}`, external: false })),
    },
    { key: 'lotes', label: t.nav.lotes, href: ROUTES.lotes, active: pathname === ROUTES.lotes },
    { key: 'golfe', label: t.nav.golfe, href: ROUTES.golfe, active: pathname === ROUTES.golfe },
    { key: 'hotel', label: t.nav.hotel, href: ROUTES.hotel, active: pathname === ROUTES.hotel },
    { key: 'eventos', label: t.nav.eventos, href: ROUTES.eventos, active: pathname === ROUTES.eventos },
  ];

  const langOptions = LANGS.map((l) => ({ key: l, label: `${LANG_LABELS[l]} — ${LANG_NAMES[l]}` }));

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
          background: headerBg, boxShadow: headerShadow, backdropFilter: 'blur(10px)',
          transition: 'background 500ms ease, box-shadow 500ms ease',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <Link href={ROUTES.home} aria-label="Aquiraz Riviera" style={{ display: 'flex', alignItems: 'center' }}>
            <img src={IMAGES.logo} alt="Aquiraz Riviera" style={{ height: 40, width: 'auto', display: 'block', filter: logoFilter, transition: 'filter 400ms ease' }} />
          </Link>

          <nav aria-label="Navegação principal" style={{ display: 'flex', alignItems: 'center', gap: 6 }} data-desktop-nav="1">
            {navDefs.map((item) => (
              <div key={item.key} style={{ position: 'relative' }}
                onMouseEnter={item.subItems ? () => setNavHoverKey(item.key) : undefined}
                onMouseLeave={item.subItems ? () => setNavHoverKey(null) : undefined}
              >
                <Link href={item.href} className="nav-hover" style={{
                  display: 'inline-block', background: 'none', border: 'none', borderRadius: 4, cursor: 'pointer',
                  fontFamily: 'var(--font-sans)', fontSize: 14, letterSpacing: '0.03em', padding: '10px 14px',
                  color: item.active ? '#b68a4e' : headerTextColor, transition: 'color 300ms ease, background 300ms ease',
                }}>
                  {item.label}
                </Link>
                {item.subItems && navHoverKey === item.key && (
                  <div style={{
                    position: 'absolute', top: '100%', left: 0, minWidth: 230, background: '#fff',
                    boxShadow: '0 20px 40px rgba(22,35,43,0.14)', borderRadius: 2, padding: '8px 0', animation: 'slideDown 220ms ease',
                  }}>
                    {item.subItems.map((sub) => (
                      <NavDropdownLink key={sub.key} href={sub.href} external={sub.external}>{sub.label}</NavDropdownLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label="Idioma"
                style={{
                  display: 'flex', alignItems: 'center', gap: 6, background: 'none',
                  border: `1px solid ${langBorderColor}`, borderRadius: 20, padding: '7px 14px', cursor: 'pointer',
                  fontSize: 13, letterSpacing: '0.06em', color: headerTextColor, transition: 'color 300ms ease, border-color 300ms ease',
                }}
              >
                {LANG_LABELS[lang]} <span style={{ fontSize: 10 }}>▾</span>
              </button>
              {langMenuOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 10px)', right: 0, background: '#fff',
                  boxShadow: '0 20px 40px rgba(22,35,43,0.16)', borderRadius: 10, padding: 6, minWidth: 150, animation: 'slideDown 220ms ease',
                }}>
                  {langOptions.map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => { setLang(opt.key as Lang); setLangMenuOpen(false); }}
                      style={{
                        display: 'flex', width: '100%', alignItems: 'center', gap: 10, textAlign: 'left',
                        background: lang === opt.key ? '#f0e8d6' : 'transparent', border: 'none', borderRadius: 6,
                        cursor: 'pointer', padding: '9px 12px', fontFamily: 'var(--font-sans)', fontSize: 13.5, color: '#16232b',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menu"
              data-mobile-toggle="1"
              style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 6, flexDirection: 'column', gap: 5 }}
            >
              <span style={{ display: 'block', width: 24, height: 1.5, background: headerTextColor }} />
              <span style={{ display: 'block', width: 24, height: 1.5, background: headerTextColor }} />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <MobileMenu navDefs={navDefs} langOptions={langOptions} lang={lang} onSetLang={setLang} onClose={() => setMobileMenuOpen(false)} />
      )}
    </>
  );
}

function NavDropdownLink({ href, external, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  const style: React.CSSProperties = {
    display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', borderRadius: 4,
    cursor: 'pointer', padding: '10px 20px', fontFamily: 'var(--font-sans)', fontSize: 13.5, color: '#16232b',
    transition: 'background 200ms ease',
  };
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="dropdown-link" style={style}>{children}</a>
    );
  }
  return (
    <Link href={href} className="dropdown-link" style={style}>{children}</Link>
  );
}
