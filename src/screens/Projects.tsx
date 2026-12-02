import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { useLang } from '../i18n';
import { Chapter, Rise, Scroller, T, useLayoutSizes } from '../components/Cinematic';
import { projectImages, projectsHero } from '../images';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

export function Projects() {
  const { big } = useLayoutSizes();
  const { t, content } = useLang();
  const projects = content.projects;
  const h1 = big ? 128 : 58;
  const h2 = big ? 96 : 46;

  return (
    <Scroller>
      {(scrollY, height) => (
        <>
          <Chapter scrollY={scrollY} height={height} justify="center" image={projectsHero} shade>
            <Rise>
              <Text style={T.label}>{t.projLabel}   ·   {projects.length} {t.projPhases}</Text>
              <Text style={[styles.h1, { fontSize: h1, lineHeight: h1 * 0.98 }]}>
                {t.projA}{'\n'}
                <Text style={{ fontFamily: fonts.serifItalic }}>{t.projB}</Text>
              </Text>
              <Text style={[T.body, { marginTop: 28 }]}>{t.projSub}</Text>
            </Rise>
          </Chapter>

          {projects.map((p, i) => {
            const img = projectImages[i];
            const side = big && !!img;
            return (
              <Chapter
                key={p.stage + i}
                scrollY={scrollY}
                height={height}
                ghost={img ? undefined : p.stage}
                glow={i % 2 ? colors.cyan : colors.green}
                justify="center"
              >
                <View style={{ flexDirection: side ? 'row' : 'column', alignItems: side ? 'center' : 'flex-start', gap: side ? 72 : 32 }}>
                  <View style={{ flex: side ? 1 : undefined }}>
                    <Rise>
                      <Text style={styles.phase}>{t.phase} {p.stage} / {String(projects.length).padStart(2, '0')}</Text>
                      <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 * 1.02 }]}>{clean(p.title)}</Text>
                    </Rise>
                    <Rise delay={0.08}>
                      <Text style={[T.body, { marginTop: 20, maxWidth: 560 }]}>{clean(p.description)}</Text>
                      <View style={styles.chips}>
                        {p.tech.map((t, k) => (
                          <View key={k} style={styles.chip}>
                            <Text style={styles.chipText}>{clean(t)}</Text>
                          </View>
                        ))}
                      </View>
                    </Rise>
                    <Rise delay={0.14}>
                      <Pressable
                        disabled={!p.url}
                        onPress={() => p.url && Linking.openURL(p.url)}
                        hitSlop={8}
                        style={({ pressed }) => [styles.linkRow, pressed && { opacity: 0.6 }]}
                      >
                        <Text style={styles.link}>{t.viewCode}</Text>
                      </Pressable>
                    </Rise>
                  </View>
                  {img ? (
                    <Rise delay={0.12}>
                      <View style={[styles.imgCard, { width: big ? 460 : 260, height: big ? 460 : 260 }]}>
                        <Image source={img.src} resizeMode="cover" style={{ width: '100%', height: '100%', transform: [{ scale: img.scale ?? 1 }] }} />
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
  imgCard: {
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#0A0D18',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 18 },
  },
  h1: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -2, marginTop: 18 },
  h2: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -1.5, marginTop: 14 },
  phase: { fontFamily: fonts.mono, fontSize: 14, letterSpacing: 2.2, color: colors.green },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 26 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  chipText: { fontFamily: fonts.mono, fontSize: 14, color: '#E3E8F2' },
  linkRow: { marginTop: 30, alignSelf: 'flex-start' },
  link: { fontFamily: fonts.medium, fontSize: 17, color: '#B49CFA', letterSpacing: 0.4 },
});