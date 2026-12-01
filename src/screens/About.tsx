import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, fonts } from '../theme';
import { profile, stats, skillGroups, techStrip, offCode, contacts } from '../data';
import { Marquee } from '../components/Marquee';
import { Chapter, ProgressBar, RevealText, Rise, T, useLayoutSizes } from '../components/Cinematic';
import { photo, offImages, skillImage } from '../images';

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
    <Animated.View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 44 }, s]}>
      <View style={{ width: 1, height: 44, backgroundColor: colors.text }} />
      <Text style={T.label}>SCROLL</Text>
    </Animated.View>
  );
}

export function About() {
  const { height, big } = useLayoutSizes();
  const scrollY = useSharedValue(0);
  const maxScroll = useSharedValue(1);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const [first, ...rest] = profile.name.split(' ');
  const hero = big ? 150 : 68;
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
        {/* 1. Abertura */}
        <Chapter scrollY={scrollY} height={height} image={photo}>
          <Rise>
            <Text style={T.label}>01 · SOBRE   ·   LVL {clean(profile.level)}</Text>
            <Text style={[styles.hero, { fontSize: hero, lineHeight: hero * 0.98, marginTop: 18 }]}>
              {first}
              {'\n'}
              <Text style={{ fontFamily: fonts.serifItalic }}>{rest.join(' ')}</Text>
            </Text>
            <Text style={styles.tagline}>{clean(profile.tagline)}</Text>
            <ScrollCue />
          </Rise>
        </Chapter>

        {/* 2. Apresentação, palavra a palavra */}
        <Chapter scrollY={scrollY} height={height} justify="center" glow={colors.violet}>
          <Text style={[T.label, { marginBottom: 28 }]}>SOBRE MIM</Text>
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

        {/* 3. Faixa de tecnologias */}
        <View style={{ paddingVertical: 8 }}>
          <Marquee items={techStrip.map(clean)} />
        </View>

        {/* 4. Números */}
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

        {/* 5. Skill tree sobre a foto do setup */}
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

        {/* 6. Fora do código */}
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

        {/* 7. Contactos */}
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
  hero: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -2 },
  tagline: { fontFamily: fonts.mono, fontSize: 17, color: colors.cyan, marginTop: 22, textShadowColor: 'rgba(0,0,0,0.7)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 10 },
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