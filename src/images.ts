import { ImageSourcePropType } from 'react-native';

export const photo = require('../assets/images/eu.jpeg');

export type OffImage = {
  src: ImageSourcePropType;
  /** Em ecrãs largos, mostra a foto de lado (boa para fotos verticais ou pequenas). */
  split?: boolean;
  side?: 'left' | 'right';
};

// Imagem de cada interesse de "Fora do código". A chave tem de ser igual ao título em data.ts.
export const offImages: Record<string, OffImage> = {
  Desporto: { src: require('../assets/images/futsal.jpeg') },
  Música: { src: require('../assets/images/musica.png'), split: true, side: 'right' },
  Viagens: { src: require('../assets/images/viagem.jpg'), split: true, side: 'left' },
};

// Fundo da capa "Fora do código".
export const hobbiesHero = require('../assets/images/OffCode.png');
// Imagem da secção "Skill tree".
export const skillImage = require('../assets/images/setup.jpeg');

// Logótipo de cada missão de Experiência, pela mesma ordem de `missions` em data.ts.
// Deixa `undefined` numa posição que ainda não tem imagem.
export const missionLogos: (ImageSourcePropType | undefined)[] = [
  require('../assets/images/experiencia1.png'),
  undefined,
];
// Fundos das capas de Experiência e Projetos.
export const experienceHero = require('../assets/images/Experiencia.png');
export const projectsHero = require('../assets/images/Projetos.png');
// Imagem de cada projeto, pela mesma ordem de `projects` em data.ts.
// `scale` aproxima a imagem (útil quando o logótipo tem muita margem à volta).
// Deixa `undefined` numa posição que ainda não tem imagem.
export const projectImages: ({ src: ImageSourcePropType; scale?: number } | undefined)[] = [
  { src: require('../assets/images/LOW_GAS.jpg') },
  { src: require('../assets/images/REXP.png'), scale: 1.75 },
  undefined,
  undefined,
  undefined,
];