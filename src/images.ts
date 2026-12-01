import { ImageSourcePropType } from 'react-native';

export const photo = require('../assets/images/eu.jpeg');

// Imagem de cada interesse de "Fora do código". A chave tem de ser igual ao título em data.ts.
export const offImages: Record<string, ImageSourcePropType> = {
  Desporto: require('../assets/images/futsal.jpeg'),
  Música: require('../assets/images/musica.jpg'),
  Viagens: require('../assets/images/viagem.jpg'),
};
// Imagem da secção "Skill tree".
export const skillImage = require('../assets/images/setup.jpeg');