import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { useLang } from '../i18n';
import { Chapter, Rise, Scroller, T, useLayoutSizes } from '../components/Cinematic';
import { experienceHero, missionLogos } from '../images';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

export function Experience() {
  const { big } = useLayoutSizes();
  const { t, content } = useLang();
  const missions = content.missions;
  const h1 = big ? 128 : 58;
  const h2 = big ? 84 : 42;

  return (
    <Scroller>
      {(scrollY, height) => (
        <>
          <Chapter scrollY={scrollY} height={height} justify="center" image={experienceHero} shade>
            <Rise>
              <Text style={T.label}>{t.expLabel}</Text>
              <Text style={[styles.h1, { fontSize: h1, lineHeight: h1 * 0.98 }]}>
                {t.expA}{'\n'}
                <Text style={{ fontFamily: fonts.serifItalic }}>{t.expB}</Text>
              </Text>
              <Text style={[T.body, { marginTop: 28 }]}>{t.expSub}</Text>
            </Rise>
          </Chapter>

          {missions.map((m, i) => {
            const logo = missionLogos[i];
            const side = big && !!logo;
            return (
              <Chapter
                key={i}
                scrollY={scrollY}
                height={height}
                ghost={logo ? undefined : `0${i + 1}`}
                glow={i % 2 ? colors.cyan : colors.violet}
                justify="center"
              >
                <View style={{ flexDirection: side ? 'row' : 'column', alignItems: side ? 'center' : 'flex-start', gap: side ? 72 : 36 }}>
                  <View style={{ flex: side ? 1 : undefined }}>
                    <Rise>
                      <Text style={styles.period}>{clean(m.period)}</Text>
                      <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 * 1.04 }]}>{clean(m.role)}</Text>
                      <Text style={styles.company}>{clean(m.company)}</Text>
                    </Rise>
                    <Rise delay={0.08}>
                      <View style={styles.rule} />
                      <Text style={[T.body, { maxWidth: 560 }]}>{clean(m.summary)}</Text>
                    </Rise>
                  </View>
                  {logo ? (
                    <Rise delay={0.12}>
                      <View style={[styles.logoCard, { width: big ? 420 : 240, height: big ? 210 : 120 }]}>
                        <Image source={logo} resizeMode="contain" style={{ width: '100%', height: '100%', transform: [{ scale: 1.35 }] }} />
                      </View>
                    </Rise>
                  ) : null}
                </View>
              </Chapter>
            );
          })}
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
  logoCard: {
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    padding: 0,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
  },
  rule: { width: 56, height: 1, backgroundColor: colors.violet, marginVertical: 26 },
});