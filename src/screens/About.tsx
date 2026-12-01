import React from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { profile, stats, skillGroups, techStrip, offCode, contacts } from '../data';
import { Heading, Hairline, Label } from '../components/ui';
import { Marquee } from '../components/Marquee';
import { photo, moments } from '../images';

export function About() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Label left="01 · SOBRE" right={`LVL ${profile.level}`} />
      <Heading light="Sobre" bold="mim" />
      {photo ? <Image source={photo} style={styles.photo} /> : null}
      <Text style={styles.p}>
        Olá! Chamo-me {profile.name}, tenho {profile.age} anos e estudo {profile.course} na{' '}
        {profile.school}. {profile.about} Estou sempre disponível para conversar sobre projetos. Vamos falar?
      </Text>

      <View style={styles.bleed}>
        <Marquee items={techStrip} />
      </View>

      <View style={styles.stats}>
        {stats.map((s) => (
          <View key={s.label} style={{ flex: 1 }}>
            <Text style={[styles.statValue, { color: colors[s.color] }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      <Hairline />

      <Label left="SKILL TREE" />
      {skillGroups.map((g) => (
        <View key={g.name} style={styles.group}>
          <Text style={styles.groupName}>{g.name}</Text>
          <Text style={styles.items}>{g.items.join('  ·  ')}</Text>
        </View>
      ))}

      <Hairline />

      <Heading light="Fora do" bold="código" />
      {offCode.map((o, i) => (
        <View key={i} style={styles.off}>
          <Text style={styles.offTitle}>{o.title}</Text>
          <Text style={styles.offText}>{o.text}</Text>
        </View>
      ))}

      {moments.length > 0 ? (
        <>
          <Hairline />
          <Heading light="Mo" bold="mentos" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bleed}
            contentContainerStyle={styles.moments}
          >
            {moments.map((m, i) => (
              <Image key={i} source={m} style={styles.moment} />
            ))}
          </ScrollView>
        </>
      ) : null}

      <Hairline />

      <Label left="CONTACTOS" />
      {contacts.map((c) => (
        <Pressable
          key={c.label}
          disabled={!c.url}
          onPress={() => c.url && Linking.openURL(c.url)}
          style={styles.contact}
        >
          <Text style={styles.contactLabel}>{c.label}</Text>
          <Text style={[styles.contactValue, c.url && { color: colors.text }]}>{c.value}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 28, paddingTop: 80, paddingBottom: 150 },
  photo: { width: 96, height: 96, borderRadius: 48, marginTop: 22 },
  moments: { paddingHorizontal: 28, gap: 12, marginTop: 20 },
  moment: { width: 200, height: 260, borderRadius: 16 },
  p: { fontFamily: fonts.regular, fontSize: 17, lineHeight: 27, color: colors.body, marginTop: 22 },
  bleed: { marginHorizontal: -28, marginVertical: 32 },
  stats: { flexDirection: 'row' },
  statValue: { fontFamily: fonts.light, fontSize: 34, letterSpacing: -0.8 },
  statLabel: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.muted, marginTop: 4 },
  group: { marginTop: 16 },
  groupName: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.violet },
  items: { fontFamily: fonts.regular, fontSize: 16, color: colors.body, marginTop: 6 },
  off: { marginTop: 22 },
  offTitle: { fontFamily: fonts.semibold, fontSize: 17, color: colors.text },
  offText: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24, color: colors.body, marginTop: 4 },
  contact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  contactLabel: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.muted },
  contactValue: { fontFamily: fonts.regular, fontSize: 15, color: colors.muted },
});