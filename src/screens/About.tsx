import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { colors, fonts } from '../theme';
import { techStrip } from '../data';
import { useLang } from '../i18n';
import { Marquee } from '../components/Marquee';
import { Chapter, ProgressBar, RevealText, Rise, T, useLayoutSizes } from '../components/Cinematic';
import { hobbiesHero, offImages, skillImage } from '../images';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

export function About() {
  const { height, big } = useLayoutSizes();
  const { t, content } = useLang();
  const { profile, stats, skillGroups, offCode } = content;
  const scrollY = useSharedValue(0);
  const maxScroll = useSharedValue(1);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const h2 = big ? 112 : 54;
  const intro = t.intro(profile.name, clean(profile.age), clean(profile.course), clean(profile.school), clean(profile.about));

  return (
    <View style={{ flex: 1 }}>
      <ProgressBar scrollY={scrollY} max={maxScroll} />
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={(_, h) => {
          maxScroll.value = h - height;
        }}
      >
        {/* 1. Apresentação, palavra a palavra */}
        <Chapter scrollY={scrollY} height={height} factor={big ? 1 : 1.3} justify="center" glow={colors.violet}>
          <Text style={[T.label, { marginBottom: 28 }]}>{t.aboutLabel}   ·   LVL {clean(profile.level)}</Text>
          <RevealText
            text={intro}
            style={{
              fontFamily: fonts.serifLight,
              fontSize: big ? 56 : 29,
              lineHeight: big ? 66 : 37,
              color: colors.text,
            }}
          />
        </Chapter>

        {/* 2. Faixa de tecnologias */}
        <View style={{ paddingVertical: 8 }}>
          <Marquee items={techStrip.map(clean)} />
        </View>

        {/* 3. Números */}
        <Chapter scrollY={scrollY} height={height} factor={0.75} justify="center" glow={colors.cyan}>
          <View style={{ flexDirection: big ? 'row' : 'column', gap: big ? 40 : 36 }}>
            {stats.map((s, i) => (
              <Rise key={s.label} delay={i * 0.06} style={{ flex: big ? 1 : undefined, alignItems: 'center' }}>
                <Text style={[styles.stat, { color: colors[s.color], fontSize: big ? 120 : 76, textAlign: 'center' }]}>
                  {clean(s.value)}
                </Text>
                <Text style={[T.label, { textAlign: 'center', marginTop: 6 }]}>{s.label}</Text>
              </Rise>
            ))}
          </View>
        </Chapter>

        {/* 4. Skill tree sobre a foto do setup */}
        <Chapter scrollY={scrollY} height={height} factor={1.1} image={skillImage} justify="center" shade>
          <Rise>
            <Text style={T.label}>SKILL TREE</Text>
            <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 }]}>
              {t.skillA}<Text style={{ fontFamily: fonts.serifItalic }}>{t.skillB}</Text>
            </Text>
          </Rise>
          <View style={{ marginTop: 36, gap: 26, maxWidth: big ? 640 : '100%' }}>
            {skillGroups.map((g, i) => (
              <Rise key={g.name} delay={i * 0.05}>
                <Text style={styles.groupName}>{g.name}</Text>
                <Text style={[styles.skills, { fontSize: big ? 38 : 26, lineHeight: big ? 46 : 34 }]}>
                  {g.items.map(clean).join('   ·   ')}
                </Text>
              </Rise>
            ))}
          </View>
        </Chapter>

        {/* 5. Fora do código */}
        <Chapter scrollY={scrollY} height={height} factor={0.7} justify="center" image={hobbiesHero} shade>
          <Rise>
            <Text style={T.label}>{t.hobbiesLabel}</Text>
            <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 }]}>
              {t.hobbiesA}<Text style={{ fontFamily: fonts.serifItalic }}>{t.hobbiesB}</Text>
            </Text>
          </Rise>
        </Chapter>

        {offCode.map((o, i) => (
          <Chapter
            key={o.key}
            scrollY={scrollY}
            height={height}
            image={offImages[o.key]?.src}
            split={offImages[o.key]?.split}
            side={offImages[o.key]?.side}
            ghost={offImages[o.key] ? undefined : `0${i + 1}`}
            glow={i % 2 ? colors.cyan : colors.green}
          >
            <Rise>
              <Text style={T.label}>0{i + 1} / 0{offCode.length}</Text>
              <Text style={[styles.h2, { fontSize: h2, lineHeight: h2, marginTop: 14 }]}>{o.title}</Text>
            </Rise>
            <Rise delay={0.08}>
              <Text style={[T.body, { marginTop: 18 }]}>{clean(o.text)}</Text>
            </Rise>
          </Chapter>
        ))}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  h2: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -1.5, marginTop: 10 },
  stat: { fontFamily: fonts.light, letterSpacing: -4, textAlign: 'center' },
  groupName: { fontFamily: fonts.mono, fontSize: 14, letterSpacing: 2.4, color: '#B49CFA', marginBottom: 8 },
  skills: { fontFamily: fonts.serifLight, color: colors.text },
});