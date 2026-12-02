import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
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
import { Lang, useLang } from '../i18n';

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

function LangSwitch() {
  const { lang, setLang } = useLang();
  const options: { id: Lang; label: string; a11y: string }[] = [
    { id: 'pt', label: 'PT', a11y: 'Português' },
    { id: 'en', label: 'EN', a11y: 'English' },
  ];
  return (
    <View style={styles.switchWrap} pointerEvents="box-none">
      <BlurView intensity={60} tint="dark" style={styles.switchPill}>
        {options.map((o) => {
          const active = o.id === lang;
          return (
            <Pressable
              key={o.id}
              accessibilityRole="button"
              accessibilityLabel={o.a11y}
              accessibilityState={{ selected: active }}
              onPress={() => setLang(o.id)}
              style={[styles.switchItem, active && styles.switchItemActive]}
            >
              <Text style={[styles.switchText, active && { color: colors.text }]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

export function Home({ onGo }: { onGo: (n: number) => void }) {
  const { height, big } = useLayoutSizes();
  const { t } = useLang();
  const scrollY = useSharedValue(0);
  const [first, ...rest] = profile.name.split(' ');
  const hero = big ? 150 : 68;

  return (
    <View style={{ flex: 1 }}>
      <Chapter scrollY={scrollY} height={height} image={photo} imageShift={big ? 0.16 : 0}>
        <Rise>
          <Text style={T.label}>{t.portfolio} · {new Date().getFullYear()}</Text>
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
            <Text style={styles.ctaText}>{t.aboutCta}</Text>
          </Pressable>
          <ScrollCue />
        </Rise>
      </Chapter>
      <LangSwitch />
    </View>
  );
}

const styles = StyleSheet.create({
  switchWrap: { position: 'absolute', top: 24, right: 24, zIndex: 30 },
  switchPill: {
    flexDirection: 'row',
    padding: 4,
    gap: 2,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
  },
  switchItem: { minWidth: 46, minHeight: 36, borderRadius: 999, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  switchItemActive: { backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.32)' },
  switchText: { fontFamily: fonts.mono, fontSize: 13, letterSpacing: 1.6, color: '#C5CCDB' },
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