'use client';

import { useLang } from '@/lib/i18n/LanguageProvider';
import { useCookieConsent, type CookiePrefs } from '@/lib/CookieConsentProvider';

export function CookieConsent() {
  const { t } = useLang();
  const { prefs, bannerVisible, settingsOpen, acceptAll, openSettings, closeSettings, togglePref, savePrefs } = useCookieConsent();

  return (
    <>
      {bannerVisible && (
        <div style={{
          position: 'fixed', left: 24, right: 24, bottom: 24, maxWidth: 640, margin: '0 auto',
          background: '#fff', borderRadius: 10, boxShadow: '0 20px 60px rgba(22,35,43,0.25)', padding: '26px 28px',
          zIndex: 400, animation: 'slideDown 420ms cubic-bezier(.16,.7,.3,1) reverse',
        }}>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#3a4a44', margin: '0 0 18px' }}>{t.cookie.bannerText}</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button onClick={acceptAll} style={{ background: '#16232b', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: 2, fontSize: 13.5, cursor: 'pointer' }}>
              {t.cookie.acceptAll}
            </button>
            <button onClick={openSettings} style={{ background: 'none', border: '1px solid #c9bda3', color: '#16232b', padding: '11px 22px', borderRadius: 2, fontSize: 13.5, cursor: 'pointer' }}>
              {t.cookie.settings}
            </button>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(22,35,43,0.5)', zIndex: 410,
          display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn 300ms ease', padding: 20,
        }}>
          <div style={{ background: '#fff', borderRadius: 12, maxWidth: 560, width: '100%', maxHeight: '82vh', overflowY: 'auto', padding: 36 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#16232b', margin: 0, fontWeight: 500 }}>{t.cookie.panelTitle}</h2>
              <button onClick={closeSettings} aria-label={t.cookie.close} style={{ background: 'none', border: 'none', fontSize: 24, color: '#8a8070', cursor: 'pointer', lineHeight: 1 }}>×</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginBottom: 28 }}>
              {t.cookie.categories.map((cat) => {
                const key = cat.key as keyof CookiePrefs;
                const on = prefs[key];
                return (
                  <div key={cat.key} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'flex-start', paddingBottom: 20, borderBottom: '1px solid #f0ebe0' }}>
                    <div>
                      <div style={{ fontSize: 14.5, color: '#16232b', fontWeight: 500, marginBottom: 4 }}>{cat.label}</div>
                      <div style={{ fontSize: 13, color: '#8a8070', lineHeight: 1.5 }}>{cat.desc}</div>
                    </div>
                    {cat.key === 'necessary' ? (
                      <span style={{ fontSize: 12, color: '#3c7a7e', whiteSpace: 'nowrap', marginTop: 2 }}>{t.cookie.alwaysActive}</span>
                    ) : (
                      <button
                        onClick={() => togglePref(key)}
                        aria-label={cat.label}
                        style={{
                          flex: 'none', width: 44, height: 24, borderRadius: 14, background: on ? '#3c7a7e' : '#d9d0bd',
                          border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 250ms ease', marginTop: 2,
                        }}
                      >
                        <span style={{
                          position: 'absolute', top: 2, left: on ? 22 : 2, width: 20, height: 20, borderRadius: '50%',
                          background: '#fff', transition: 'left 250ms ease', display: 'block',
                        }} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <button onClick={savePrefs} style={{ width: '100%', background: '#16232b', color: '#fff', border: 'none', padding: 14, borderRadius: 2, fontSize: 14, cursor: 'pointer' }}>
              {t.cookie.save}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
