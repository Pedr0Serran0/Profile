import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { colors, fonts } from '../theme';
import { profile, stats, skillGroups, techStrip, offCode, contacts } from '../data';
import { Marquee } from '../components/Marquee';
import { Chapter, ProgressBar, RevealText, Rise, T, useLayoutSizes } from '../components/Cinematic';
import { offImages, skillImage } from '../images';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

export function About() {
  const { height, big } = useLayoutSizes();
  const scrollY = useSharedValue(0);
  const maxScroll = useSharedValue(1);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const h2 = big ? 112 : 54;
  const intro = `Olá! Chamo-me ${profile.name}, tenho ${clean(profile.age)} anos e estudo ${clean(profile.course)} na ${clean(profile.school)}. ${clean(profile.about)} Estou sempre disponível para conversar sobre projetos. Vamos falar?`;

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
        <Chapter scrollY={scrollY} height={height} justify="center" glow={colors.violet}>
          <Text style={[T.label, { marginBottom: 28 }]}>01 · SOBRE MIM   ·   LVL {clean(profile.level)}</Text>
          <RevealText
            text={intro}
            style={{
              fontFamily: fonts.serifLight,
              fontSize: big ? 56 : 32,
              lineHeight: big ? 66 : 40,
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
              Skill <Text style={{ fontFamily: fonts.serifItalic }}>tree</Text>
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
        <Chapter scrollY={scrollY} height={height} factor={0.7} justify="center" glow={colors.violet}>
          <Rise>
            <Text style={T.label}>FORA DO CÓDIGO</Text>
            <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 }]}>
              Fora do <Text style={{ fontFamily: fonts.serifItalic }}>código</Text>
            </Text>
          </Rise>
        </Chapter>

        {offCode.map((o, i) => (
          <Chapter
            key={o.title}
            scrollY={scrollY}
            height={height}
            image={offImages[o.title]?.src}
            split={offImages[o.title]?.split}
            side={offImages[o.title]?.side}
            ghost={offImages[o.title] ? undefined : `0${i + 1}`}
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

        {/* 6. Contactos */}
        <Chapter scrollY={scrollY} height={height} justify="center" glow={colors.cyan}>
          <Rise>
            <Text style={T.label}>CONTACTOS</Text>
            <Text style={[styles.h2, { fontSize: h2, lineHeight: h2 }]}>
              Gostou do que viu?{'\n'}
              <Text style={{ fontFamily: fonts.serifItalic }}>Contacte-me.</Text>
            </Text>
          </Rise>
          <View style={{ marginTop: 40 }}>
            {contacts.map((c, i) => (
              <Rise key={c.label} delay={0.05 + i * 0.04}>
                <Pressable
                  disabled={!c.url}
                  onPress={() => c.url && Linking.openURL(c.url)}
                  style={({ pressed }) => [styles.contact, pressed && { opacity: 0.6 }]}
                >
                  <Text style={T.label}>{c.label}</Text>
                  <Text style={[styles.contactValue, { fontSize: big ? 30 : 20 }]}>
                    {clean(c.value)}
                    {c.url ? '  ↗' : ''}
                  </Text>
                </Pressable>
              </Rise>
            ))}
          </View>
          <Text style={[T.label, { marginTop: 48 }]}>© 2026 {profile.name.toUpperCase()}</Text>
        </Chapter>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  h2: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -1.5, marginTop: 10 },
  stat: { fontFamily: fonts.light, letterSpacing: -4, textAlign: 'center' },
  groupName: { fontFamily: fonts.mono, fontSize: 14, letterSpacing: 2.4, color: '#B49CFA', marginBottom: 8 },
  skills: { fontFamily: fonts.serifLight, color: colors.text },
  contact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 22,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  contactValue: { fontFamily: fonts.light, color: colors.text, flexShrink: 1, textAlign: 'right' },
});