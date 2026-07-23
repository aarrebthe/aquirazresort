// Photography, logo and partner logos are hotlinked from the live current site.
// TODO before production launch: re-host these on your own CDN/storage — see README "Assets".
const WP = 'https://aquiraz-riviera.com/wp-content/uploads';

export const IMAGES = {
  logo: `${WP}/2021/10/cropped-logo-aquiraz-menu.png`,
  logoFooter: `${WP}/2021/10/logo-aquiraz-rodape.png`,
  logoDibra: `${WP}/2021/10/logo-dibra-rodape.png`,
  logoDomPedro: `${WP}/elementor/thumbs/logo-dpedro-rodape-pf3k8vy8xdfe3vfabmmhe5vqj56qvcogo0wjpx9hre.png`,
  logoSolverde: `${WP}/2021/10/logo-solverde-rodape.png`,
  logoCeara: `${WP}/2021/10/logo-cearainvestmentfund-rodape.png`,
  heroHome: `${WP}/2021/10/piscina-palmeiras.jpg`,
  resort1: `${WP}/2021/11/1.1-SOBRE-O-COMPLEXO-1-1.jpg`,
  resort2: `${WP}/2021/11/1.1-SOBRE-O-COMPLEXO-2-1.jpg`,
  resort3: `${WP}/2021/11/1.1-SOBRE-O-COMPLEXO-3-1.jpg`,
  resort4: `${WP}/2021/11/1.1-SOBRE-O-COMPLEXO-4-1.jpg`,
  golf1: `${WP}/2021/11/6.-CLUBE-DE-GOLFE-2-1024x683.jpg`,
  golf2: `${WP}/2021/11/6.-CLUBE-DE-GOLFE-3.jpg`,
  golfMap: `${WP}/2021/11/mapa-campo-1024x659.jpeg`,
  clubhouse: `${WP}/2021/11/7.-RESTAURANTE-CLUB-HOUSE-5-1024x683.jpg`,
  portofino1: `${WP}/2021/11/2.1-PORTOFINO-1.jpg`,
  portofino2: `${WP}/2021/11/2.1-PORTOFINO-2.jpg`,
  manhattan1: `${WP}/2021/11/2.2-MANHATTAN-1.jpg`,
  manhattan2: `${WP}/2021/11/2.2-MANHATTAN-2.jpg`,
  beachplace1: `${WP}/2021/11/2.3-BEACH-PLACE-1.jpg`,
  beachplace2: `${WP}/2021/11/2.3-BEACH-PLACE-2.jpg`,
  beachway1: `${WP}/2021/11/2.4-BEACH-WAY-1.jpg`,
  beachway2: `${WP}/2021/11/2.4-BEACH-WAY-2.jpg`,
  lotes1: `${WP}/2021/11/2.5-LOTES-1.jpg`,
  lotes2: `${WP}/2021/11/2.5-LOTES-2.jpg`,
  // Bundled client-supplied photography (see README "Assets"):
  beachClubBanner: '/images/beach-club-aerial.png',
  hotelHero: '/images/hotel-lagoon.png',
  atracoesMapa: `${WP}/2024/04/BeachClub-Mapa.jpg`,
  espacoFit: `${WP}/2024/04/entrada-clube.jpg`,
} as const;

export type ImageKey = keyof typeof IMAGES;
