import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, fonts } from '../theme';
import { useLang } from '../i18n';

export const TABS = ['Início', 'Sobre', 'Experiência', 'Projetos', 'Contacto'] as const;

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
      {index === 4 && (
        <>
          <Rect x={3} y={5} width={18} height={14} rx={2} {...p} />
          <Path d="M3.5 7l8.5 6 8.5-6" {...p} />
        </>
      )}
    </Svg>
  );
}

type Props = { tab: number; onChange: (n: number) => void };

export function Dock({ tab, onChange }: Props) {
  const insets = useSafeAreaInsets();
  const { t } = useLang();
  return (
    <View style={[styles.wrap, { bottom: Math.max(insets.bottom, 12) + 8 }]} pointerEvents="box-none">
      <BlurView intensity={70} tint="dark" style={styles.pill}>
        {/* Brilho de vidro: luz a escorrer do canto de cima */}
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(255,255,255,0.22)', 'rgba(255,255,255,0.03)', 'rgba(255,255,255,0.10)']}
          locations={[0, 0.55, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {TABS.map((key, i) => {
          const label = t.tabs[i];
          const active = i === tab;
          return (
            <Pressable
              key={key}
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
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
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
  itemActive: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 16,
  },
  label: { color: colors.text, fontFamily: fonts.medium, fontSize: 14 },
});