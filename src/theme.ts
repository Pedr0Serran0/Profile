import { Easing } from 'react-native-reanimated';

export const colors = {
  bg: '#06070B',
  text: '#F2F4F8',
  body: '#C3C9D6',
  muted: '#8B93A7',
  violet: '#8B5CF6',
  cyan: '#22D3EE',
  green: '#34D399',
  dock: '#0D0F15',
  glass: 'rgba(255,255,255,0.04)',
  active: 'rgba(255,255,255,0.10)',
  line: 'rgba(255,255,255,0.10)',
  lineStrong: 'rgba(255,255,255,0.14)',
};

export const fonts = {
  light: 'Inter_300Light',
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'JetBrainsMono_500Medium',
  serif: 'CormorantGaramond_400Regular',
  serifLight: 'CormorantGaramond_300Light',
  serifItalic: 'CormorantGaramond_300Light_Italic',
  serifMedium: 'CormorantGaramond_500Medium',
};

// Transição entre ecrãs: 900 ms com cubic-bezier(0.77, 0, 0.175, 1).
export const TRANSITION_MS = 900;
export const TRANSITION_EASING = Easing.bezier(0.77, 0, 0.175, 1);
// Deslocamento horizontal (parallax) da grelha a cada ecrã.
export const PARALLAX_STEP = 24;
