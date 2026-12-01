import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { missions } from '../data';
import { Glass, Heading, Label } from '../components/ui';

export function Experience() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Label left="02 · EXPERIÊNCIA" />
      <Heading light="As minhas" bold="experiências" />
      <View style={styles.timeline}>
        <View style={styles.rail} />
        {missions.map((m, i) => (
          <View key={i} style={styles.row}>
            <View style={styles.node} />
            <Glass style={{ flex: 1 }}>
              <Text style={styles.period}>{m.period}</Text>
              <Text style={styles.role}>{m.role}</Text>
              <Text style={styles.company}>{m.company}</Text>
              <Text style={styles.summary}>{m.summary}</Text>
            </Glass>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 28, paddingTop: 80, paddingBottom: 150 },
  timeline: { marginTop: 32, gap: 16 },
  rail: { position: 'absolute', left: 4, top: 8, bottom: 8, width: 1, backgroundColor: colors.line },
  row: { flexDirection: 'row', gap: 16 },
  node: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.violet, marginTop: 22 },
  period: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.4, color: colors.cyan },
  role: { fontFamily: fonts.semibold, fontSize: 19, color: colors.text, marginTop: 8 },
  company: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted, marginTop: 2 },
  summary: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, color: colors.body, marginTop: 10 },
});
