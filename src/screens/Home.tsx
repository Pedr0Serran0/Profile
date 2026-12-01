import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, fonts } from '../theme';
import { profile } from '../data';
import { Chapter, Rise, T, useLayoutSizes } from '../components/Cinematic';
import { photo } from '../images';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

function ScrollCue() {
  const o = useSharedValue(0.3);
  React.useEffect(() => {
    o.value = withRepeat(
      withSequence(withTiming(1, { duration: 1100 }), withTiming(0.3, { duration: 1100 })),
      -1,
      false,
    );
  }, [o]);
  const s = useAnimatedStyle(() => ({ opacity: o.value }));
  return (
    <Animated.View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 40 }, s]}>
      <View style={{ width: 1, height: 44, backgroundColor: colors.text }} />
      <Text style={T.label}>PLAYER 01 · ONLINE</Text>
    </Animated.View>
  );
}

export function Home({ onGo }: { onGo: (n: number) => void }) {
  const { height, big } = useLayoutSizes();
  const scrollY = useSharedValue(0);
  const [first, ...rest] = profile.name.split(' ');
  const hero = big ? 150 : 68;

  return (
    <Chapter scrollY={scrollY} height={height} image={photo}>
      <Rise>
        <Text style={T.label}>PORTEFÓLIO · {new Date().getFullYear()}</Text>
        <Text style={[styles.hero, { fontSize: hero, lineHeight: hero * 0.98, marginTop: 18 }]}>
          {first}
          {'\n'}
          <Text style={{ fontFamily: fonts.serifItalic }}>{rest.join(' ')}</Text>
        </Text>
        <Text style={styles.tagline}>{clean(profile.tagline)}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => onGo(1)}
          style={({ pressed }) => [styles.cta, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.ctaText}>Sobre mim →</Text>
        </Pressable>
        <ScrollCue />
      </Rise>
    </Chapter>
  );
}

const styles = StyleSheet.create({
  hero: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -2 },
  tagline: {
    fontFamily: fonts.mono,
    fontSize: 17,
    color: colors.cyan,
    marginTop: 22,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 10,
  },
  cta: {
    alignSelf: 'flex-start',
    marginTop: 34,
    paddingHorizontal: 24,
    minHeight: 50,
    justifyContent: 'center',
    borderRadius: 999,
    backgroundColor: colors.text,
  },
  ctaText: { fontFamily: fonts.semibold, fontSize: 16, color: colors.bg },
});