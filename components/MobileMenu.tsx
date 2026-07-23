'use client';

import Link from 'next/link';
import { IMAGES } from '@/lib/images';
import type { Lang } from '@/lib/i18n/dictionaries';

type NavItem = {
  key: string;
  label: string;
  href: string;
  subItems?: { key: string; label: string; href: string; external?: boolean }[];
};

export function MobileMenu({
  navDefs, langOptions, lang, onSetLang, onClose,
}: {
  navDefs: NavItem[];
  langOptions: { key: string; label: string }[];
  lang: Lang;
  onSetLang: (l: Lang) => void;
  onClose: () => void;
}) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 300, background: '#f6f1e7', overflowY: 'auto', animation: 'fadeIn 260ms ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 24px' }}>
        <img src={IMAGES.logo} alt="Aquiraz Riviera" style={{ height: 34 }} />
        <button onClick={onClose} aria-label="Fechar menu" style={{ background: 'none', border: 'none', fontSize: 28, color: '#16232b', cursor: 'pointer', lineHeight: 1 }}>×</button>
      </div>
      <div style={{ padding: '12px 24px 48px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navDefs.map((item) => (
          <div key={item.key} style={{ borderBottom: '1px solid #e6dcc8', padding: '16px 0' }}>
            <Link href={item.href} onClick={onClose} style={{ background: 'none', border: 'none', fontFamily: 'var(--font-serif)', fontSize: 22, color: '#16232b', cursor: 'pointer', padding: 0, display: 'block' }}>
              {item.label}
            </Link>
            {item.subItems && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12, paddingLeft: 6 }}>
                {item.subItems.map((sub) => (
                  sub.external ? (
                    <a key={sub.key} href={sub.href} target="_blank" rel="noopener noreferrer" style={{ background: 'none', border: 'none', textAlign: 'left', fontFamily: 'var(--font-sans)', fontSize: 15, color: '#5c6a63', cursor: 'pointer', padding: '2px 0' }}>
                      {sub.label}
                    </a>
                  ) : (
                    <Link key={sub.key} href={sub.href} onClick={onClose} style={{ background: 'none', border: 'none', textAlign: 'left', fontFamily: 'var(--font-sans)', fontSize: 15, color: '#5c6a63', cursor: 'pointer', padding: '2px 0' }}>
                      {sub.label}
                    </Link>
                  )
                ))}
              </div>
            )}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          {langOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => onSetLang(opt.key as Lang)}
              style={{
                background: lang === opt.key ? '#f0e8d6' : 'transparent', border: '1px solid #c9bda3',
                borderRadius: 20, padding: '8px 16px', fontSize: 13, cursor: 'pointer',
              }}
            >
              {opt.key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
