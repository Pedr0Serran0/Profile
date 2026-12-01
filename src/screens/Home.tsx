import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { profile } from '../data';

export function Home({ onGo }: { onGo: (n: number) => void }) {
  return (
    <View style={styles.root}>
      <View style={styles.pill}>
        <View style={styles.dot} />
        <Text style={styles.pillText}>PLAYER 01 · ONLINE</Text>
      </View>
      <Text style={styles.h1}>
        Olá, sou o{'\n'}
        <Text style={styles.h1Bold}>{profile.firstName}!</Text>
      </Text>
      <Text style={styles.sub}>{profile.tagline}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => onGo(1)}
        style={({ pressed }) => [styles.cta, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.ctaText}>Sobre mim →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 60 },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    marginBottom: 28,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.green },
  pillText: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.muted },
  h1: { fontFamily: fonts.light, fontSize: 56, lineHeight: 62, color: colors.text, letterSpacing: -1.6 },
  h1Bold: { fontFamily: fonts.bold },
  sub: { fontFamily: fonts.mono, fontSize: 15, color: colors.cyan, marginTop: 18 },
  cta: {
    alignSelf: 'flex-start',
    marginTop: 36,
    paddingHorizontal: 22,
    minHeight: 48,
    justifyContent: 'center',
    borderRadius: 999,
    backgroundColor: colors.text,
  },
  ctaText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.bg },
});
