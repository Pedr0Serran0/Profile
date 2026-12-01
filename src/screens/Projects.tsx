import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { projects } from '../data';
import { Glass, Heading, Label } from '../components/ui';

export function Projects() {
  const [stage, setStage] = useState(0);
  const list = projects.slice(stage, stage + 2);
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Label left="03 · PROJETOS" right={`[0${stage + 1}] / [0${projects.length}]`} />
      <Heading light="Projetos em" bold="destaque" />

      <View style={styles.stages}>
        {projects.map((p, i) => (
          <Pressable
            key={p.stage + i}
            onPress={() => setStage(i)}
            accessibilityRole="button"
            accessibilityLabel={`Fase ${p.stage}`}
            style={[styles.stage, i === stage && styles.stageActive]}
          >
            <Text style={[styles.stageText, i === stage && { color: colors.text }]}>{p.stage}</Text>
          </Pressable>
        ))}
      </View>

      <View style={{ gap: 16 }}>
        {list.map((p, i) => (
          <Glass key={p.stage + i}>
            <Text style={styles.phase}>FASE [{p.stage}]</Text>
            <Text style={styles.title}>{p.title}</Text>
            <Text style={styles.desc}>{p.description}</Text>
            <View style={styles.chips}>
              {p.tech.map((t, k) => (
                <View key={k} style={styles.chip}>
                  <Text style={styles.chipText}>{t}</Text>
                </View>
              ))}
            </View>
            <Pressable onPress={() => p.url && Linking.openURL(p.url)} hitSlop={8}>
              <Text style={styles.link}>[Ver código] →</Text>
            </Pressable>
          </Glass>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 28, paddingTop: 80, paddingBottom: 150 },
  stages: { flexDirection: 'row', gap: 8, marginVertical: 26 },
  stage: {
    minWidth: 44,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
  },
  stageActive: { backgroundColor: colors.violet, borderColor: colors.violet },
  stageText: { fontFamily: fonts.mono, fontSize: 12, color: colors.muted },
  phase: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.6, color: colors.green },
  title: { fontFamily: fonts.semibold, fontSize: 20, color: colors.text, marginTop: 8 },
  desc: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, color: colors.body, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  chip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, borderWidth: 1, borderColor: colors.line },
  chipText: { fontFamily: fonts.mono, fontSize: 11, color: colors.muted },
  link: { fontFamily: fonts.medium, fontSize: 14, color: colors.violet, marginTop: 16 },
});
