import { MenuItem } from '../context/OrderContext';
import { nextMenuPoolImage, step1ImageByProductId } from './menuImageAssets';

export const step1Items: MenuItem[] = [
  {
    id: 'waffle-mini',
    name: 'Mini waffle (10 komada)',
    price: 250,
    category: 'step1',
    image: step1ImageByProductId['waffle-mini'],
  },
  {
    id: 'waffle-veliki',
    name: 'Veliki waffle (18 komada)',
    price: 330,
    category: 'step1',
    image: step1ImageByProductId['waffle-veliki'],
  },
  {
    id: 'waffle-gold',
    name: 'Gold Lolly waffle',
    price: 180,
    category: 'step1',
    image: step1ImageByProductId['waffle-gold'],
  },
  {
    id: 'burger-buns',
    name: 'Burger buns (kao zemička)',
    price: 130,
    category: 'step1',
    image: step1ImageByProductId['burger-buns'],
  },
];

export const step2Items: MenuItem[] = [
  {
    id: 'krem-osnovni',
    name: 'Osnovni kremovi',
    price: 110,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'krem-premium',
    name: 'Premium kremovi',
    price: 180,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'preliv-visnji',
    name: 'Višnji preliv',
    price: 150,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'vanila-cokolada',
    name: 'Vanila ili Čokolada mousse',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'krem-belgijska',
    name: 'Belgijska čokolada Duboki krem (salica + kašika)',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'krem-kinder',
    name: 'Kinder Bueno krem Mix krem',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'jagoda',
    name: 'Jagoda',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'visnja',
    name: 'Višnja',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'borovnica',
    name: 'Borovnica',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
  {
    id: 'sumsko-voce',
    name: 'Šumsko voće',
    price: 0,
    category: 'step2',
    image: nextMenuPoolImage(),
  },
];

export const step3Items: MenuItem[] = [
  {
    id: 'posip-osnovni',
    name: 'Osnovni posip',
    price: 30,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'posip-premium',
    name: 'Premium posip',
    price: 60,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'kokos',
    name: 'Kokos',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'starene-mrvice',
    name: 'Starene mrvice',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'prah-secer',
    name: 'Prah šećer',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'sok-kikiriki',
    name: 'Sok kikiriki',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'oreo-mrvice',
    name: 'Oreo mrvice',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'plazma-keks',
    name: 'Plazma keks',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'lesnik',
    name: 'Lešnik',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'badem',
    name: 'Badem',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'karamelizovani-kikiriki',
    name: 'Karamelizovani kikiriki',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
  {
    id: 'coko-kuglice',
    name: 'Čoko kuglice',
    price: 0,
    category: 'step3',
    image: nextMenuPoolImage(),
  },
];

export const step4Items: MenuItem[] = [
  {
    id: 'sveze-voce',
    name: 'Sveže voće',
    price: 100,
    category: 'step4',
    image: nextMenuPoolImage(),
  },
  {
    id: 'kugla-gelata',
    name: 'Kugla gelata',
    price: 150,
    category: 'step4',
    image: nextMenuPoolImage(),
  },
  {
    id: 'premium-preliv',
    name: 'Premium preliv (drizzle)',
    price: 60,
    category: 'step4',
    image: nextMenuPoolImage(),
  },
];

export const exampleCombinations = [
  {
    name: 'PRIMER KOMBINACIJE',
    items: [
      'Veliki waffle (330 RSD)',
      'Pistaći krem (168 RSD)',
      'Oreo mrvice (60 RSD)',
      'Sveža jagoda (100 RSD)',
    ],
    total: 650,
  },
];
