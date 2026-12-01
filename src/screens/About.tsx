import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { profile, stats, skillGroups } from '../data';
import { Heading, Hairline, Label } from '../components/ui';

export function About() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Label left="01 · SOBRE" right={`LVL ${profile.level}`} />
      <Heading light="Sobre" bold="mim" />
      <Text style={styles.p}>
        Olá! Chamo-me {profile.name}, tenho {profile.age} anos e estudo {profile.course} na{' '}
        {profile.school}. {profile.about} Estou sempre disponível para conversar sobre projetos. Vamos falar?
      </Text>

      <Hairline />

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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 28, paddingTop: 80, paddingBottom: 150 },
  p: { fontFamily: fonts.regular, fontSize: 17, lineHeight: 27, color: colors.body, marginTop: 22 },
  stats: { flexDirection: 'row' },
  statValue: { fontFamily: fonts.light, fontSize: 34, letterSpacing: -0.8 },
  statLabel: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.muted, marginTop: 4 },
  group: { marginTop: 16 },
  groupName: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.violet },
  items: { fontFamily: fonts.regular, fontSize: 16, color: colors.body, marginTop: 6 },
});
