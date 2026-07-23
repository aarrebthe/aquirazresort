export const ROUTES = {
  home: '/',
  resort: '/resort',
  beachclub: '/beach-club',
  condominios: '/condominios',
  lotes: '/lotes',
  golfe: '/golfe',
  hotel: '/hotel',
  eventos: '/eventos',
  contatos: '/contatos',
  comochegar: '/como-chegar',
  privacy: '/privacy-policy',
} as const;

export type RouteKey = keyof typeof ROUTES;

export const EXTERNAL_LINKS = {
  socios: 'http://socius.clubrivierabeach.com.br:58082/portal/login.htm?destino=%2F%2Findex.htm',
  condominoArea: 'https://tecnocondo.superlogica.net/clients/areadocondomino',
  lotesPartner: 'https://belavistariviera.com.br/',
  hotelWebsite: 'https://www.dompedro.com',
  facebook: 'https://www.facebook.com/aquirazriviera',
  instagram: 'https://www.instagram.com/aquirazriviera/',
  faunaFloraPdf: 'https://aquiraz-riviera.com/wp-content/uploads/2021/11/fauna-flora-aquiraz-riviera.pdf',
} as const;
