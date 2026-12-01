import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, fonts } from '../theme';

export const TABS = ['Início', 'Sobre', 'Experiência', 'Projetos'] as const;

function Icon({ index, color }: { index: number; color: string }) {
  const p = { stroke: color, strokeWidth: 1.8, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      {index === 0 && <Path d="M3 11l9-8 9 8M5 10v10h14V10" {...p} />}
      {index === 1 && (
        <>
          <Circle cx={12} cy={8} r={4} {...p} />
          <Path d="M4 21c1-4 4-6 8-6s7 2 8 6" {...p} />
        </>
      )}
      {index === 2 && (
        <>
          <Rect x={3} y={7} width={18} height={13} rx={2} {...p} />
          <Path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" {...p} />
        </>
      )}
      {index === 3 && (
        <>
          <Path d="M8 6l-6 6 6 6M16 6l6 6-6 6" {...p} />
        </>
      )}
    </Svg>
  );
}

type Props = { tab: number; onChange: (n: number) => void };

export function Dock({ tab, onChange }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { bottom: Math.max(insets.bottom, 12) + 8 }]} pointerEvents="box-none">
      <BlurView intensity={30} tint="dark" style={styles.pill}>
        {TABS.map((label, i) => {
          const active = i === tab;
          return (
            <Pressable
              key={label}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected: active }}
              onPress={() => onChange(i)}
              style={[styles.item, active && styles.itemActive]}
            >
              <Icon index={i} color={active ? colors.text : colors.muted} />
              {active && <Text style={styles.label}>{label}</Text>}
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 6,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: colors.dock,
    borderWidth: 1,
    borderColor: colors.lineStrong,
  },
  item: {
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: 12,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  itemActive: { backgroundColor: colors.active, paddingHorizontal: 16 },
  label: { color: colors.text, fontFamily: fonts.medium, fontSize: 14 },
});
