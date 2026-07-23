import type { Metadata } from 'next';
import { Spectral, Work_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n/LanguageProvider';
import { CookieConsentProvider } from '@/lib/CookieConsentProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { CustomCursor } from '@/components/CustomCursor';
import { RevealInit } from '@/components/RevealInit';

const spectral = Spectral({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const workSans = Work_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Aquiraz Riviera — Resort, Golfe e Condomínios de Alto Padrão',
    template: '%s · Aquiraz Riviera',
  },
  description:
    'Na praia de Marambaia, a 35 km de Fortaleza, 285 hectares reunindo hospitalidade cinco estrelas e o investimento imobiliário mais desejado do Nordeste.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" className={`${spectral.variable} ${workSans.variable}`}>
      <body style={{ position: 'relative', minHeight: '100vh', background: '#f6f1e7', overflowX: 'hidden' }}>
        <LanguageProvider>
          <CookieConsentProvider>
            <CustomCursor />
            <RevealInit />
            <Header />
            <main>{children}</main>
            <Footer />
            <CookieConsent />
          </CookieConsentProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
