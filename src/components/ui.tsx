import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, fonts } from '../theme';

export function Label({ left, right }: { left: string; right?: string }) {
  return (
    <View style={styles.labelRow}>
      <Text style={styles.mono}>{left}</Text>
      {right ? <Text style={styles.mono}>{right}</Text> : null}
    </View>
  );
}

export function Heading({ light, bold }: { light: string; bold: string }) {
  return (
    <Text style={styles.h2}>
      {light} <Text style={styles.h2Bold}>{bold}</Text>
    </Text>
  );
}

export function Hairline({ style }: { style?: ViewStyle }) {
  return <View style={[styles.hair, style]} />;
}

export function Glass({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.glass, style]}>{children}</View>;
}

export const styles = StyleSheet.create({
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  mono: { fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1.6, color: colors.muted },
  h2: { fontFamily: fonts.light, fontSize: 36, lineHeight: 42, color: colors.text, letterSpacing: -0.8 },
  h2Bold: { fontFamily: fonts.bold },
  hair: { height: StyleSheet.hairlineWidth * 2, backgroundColor: colors.line, marginVertical: 28 },
  glass: {
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 18,
  },
});
