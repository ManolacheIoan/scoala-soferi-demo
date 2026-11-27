// Fotografii stock (Unsplash License). Sursele exacte: CREDITS.md. Generate cu scripts/images.mjs.
export const WIDTHS = [480, 828, 1280, 1920] as const;
export const stock = {
  hero: { w: 2000, h: 1500, alt: "Mână pe volan, privire prin parbriz spre un drum însorit" },
  volan: { w: 2000, h: 1339, alt: "Mâini pe volanul unui autoturism, în timpul condusului" },
  drum: { w: 2000, h: 1302, alt: "Drum drept cu marcaj galben, sub cer senin" },
  oras: { w: 2000, h: 1333, alt: "Stradă de oraș cu trafic, într-o zi senină" },
  moto: { w: 2000, h: 1500, alt: "Ghidonul unei motociclete pe un drum printre copaci" },
  camion: { w: 2000, h: 1125, alt: "Camion alb pe un drum printre câmpuri, văzut de sus" },
  sala: { w: 2000, h: 1125, alt: "Sală de curs luminoasă, cu bănci și tablă" },
  masina: { w: 2000, h: 1334, alt: "Autoturism hatchback alb, parcat pe asfalt" },
} as const;
export type StockKey = keyof typeof stock;
