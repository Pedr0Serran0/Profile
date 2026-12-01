import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { missions } from '../data';
import { Chapter, Rise, Scroller, T, useLayoutSizes } from '../components/Cinematic';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

export function Experience() {
  const { big } = useLayoutSizes();
  const h1 = big ? 128 : 58;
  const h2 = big ? 84 : 42;

  return (
    <Scroller>
      {(scrollY, height) => (
        <>
          <Chapter scrollY={scrollY} height={height} justify="center" glow={colors.violet}>
            <Rise>
              <Text style={T.label}>02 · EXPERIÊNCIA</Text>
              <Text style={[styles.h1, { fontSize: h1, lineHeight: h1 * 0.98 }]}>
                As minhas{'\n'}
                <Text style={{ fontFamily: fonts.serifItalic }}>missões</Text>
              </Text>
              <Text style={[T.body, { marginTop: 28 }]}>O que já fiz e onde aprendi mais.</Text>
            </Rise>
          </Chapter>

          {missions.map((m, i) => (
            <Chapter
              key={i}
              scrollY={scrollY}
              height={height}
              ghost={`0${i + 1}`}
              glow={i % 2 ? colors.cyan : colors.violet}
              justify="center"
            >
              <Rise>
                <Text style={styles.period}>{clean(m.period)}</Text>
                <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 * 1.04 }]}>{clean(m.role)}</Text>
                <Text style={styles.company}>{clean(m.company)}</Text>
              </Rise>
              <Rise delay={0.08}>
                <View style={styles.rule} />
                <Text style={[T.body, { maxWidth: 560 }]}>{clean(m.summary)}</Text>
              </Rise>
            </Chapter>
          ))}
        </>
      )}
    </Scroller>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -2, marginTop: 18 },
  h2: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -1.5, marginTop: 14 },
  period: { fontFamily: fonts.mono, fontSize: 14, letterSpacing: 2.2, color: colors.cyan },
  company: { fontFamily: fonts.serifItalic, fontSize: 30, color: '#C5CCDB', marginTop: 10 },
  rule: { width: 56, height: 1, backgroundColor: colors.violet, marginVertical: 26 },
});