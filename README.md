# Aquiraz Riviera

Next.js (App Router) rebuild of the Aquiraz Riviera institutional site — a tourism, leisure, golf and
high-end real-estate complex on Marambaia beach (Aquiraz, CE). Built from the design handoff spec, with
one real route per page, a client-side PT/EN/ES language switcher, and an LGPD-style cookie consent flow.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/` — one route per page (`/`, `/resort`, `/beach-club`, `/condominios`, `/lotes`, `/golfe`,
  `/hotel`, `/eventos`, `/contatos`, `/como-chegar`, `/privacy-policy`), each a thin server `page.tsx`
  (metadata) rendering a client `*Content.tsx` component.
- `components/` — shared UI: `Header`, `Footer`, `MobileMenu`, `CookieConsent`, `CustomCursor`,
  `RevealInit` (scroll-reveal), `DotRotator` (press/testimonial rotators), `Reveal`.
- `lib/i18n/` — PT (default) / EN / ES dictionaries and the `LanguageProvider` client context
  (persists to `localStorage`, swaps copy instantly with no reload/route change).
- `lib/CookieConsentProvider.tsx` — cookie preference state, persisted to `localStorage`.
- `lib/images.ts` — image URL map. Most photography is still hotlinked from the live WordPress site;
  re-host on your own storage/CDN before a production launch. Two client-supplied photos are bundled
  under `public/images/`.

## Notes

- Beach Club tab state lives in the `?tab=` query param (e.g. `/beach-club?tab=atracoes`).
- Condomínios sections are anchors (`#portofino`, `#manhattan`, `#beachplace`, `#beachway`).
- The VIP email capture form has no backend wired up yet — needs an email/CRM endpoint.
