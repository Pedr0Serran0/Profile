import React, { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  SharedValue,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, PARALLAX_STEP } from '../theme';

const CELL = 56;

type Props = { tab: SharedValue<number> };

// Grelha em perspetiva (horizonte) a deslizar, com fade no topo e glow violeta.
export function HorizonGrid({ tab }: Props) {
  const { width, height } = useWindowDimensions();
  const scroll = useSharedValue(0);

  useEffect(() => {
    scroll.value = withRepeat(
      withTiming(CELL, { duration: 3000, easing: Easing.linear }),
      -1,
      false,
    );
    return () => cancelAnimation(scroll);
  }, [scroll]);

  const gridW = width * 3;
  const gridH = height * 1.4;
  const cols = Math.ceil(gridW / CELL) + 1;
  const rows = Math.ceil(gridH / CELL) + 2;

  const gridStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 600 },
      { rotateX: '62deg' },
      { translateX: -tab.value * PARALLAX_STEP },
      { translateY: scroll.value },
    ],
  }));

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[styles.stage, { height: height * 0.62 }]}>
        <Animated.View
          style={[
            {
              position: 'absolute',
              left: -(gridW - width) / 2,
              bottom: -gridH * 0.25,
              width: gridW,
              height: gridH,
            },
            gridStyle,
          ]}
        >
          <Svg width={gridW} height={gridH}>
            {Array.from({ length: cols }).map((_, i) => (
              <Line
                key={`v${i}`}
                x1={i * CELL}
                y1={0}
                x2={i * CELL}
                y2={gridH}
                stroke={colors.violet}
                strokeOpacity={0.35}
                strokeWidth={1}
              />
            ))}
            {Array.from({ length: rows }).map((_, i) => (
              <Line
                key={`h${i}`}
                x1={0}
                y1={i * CELL - CELL}
                x2={gridW}
                y2={i * CELL - CELL}
                stroke={colors.violet}
                strokeOpacity={0.35}
                strokeWidth={1}
              />
            ))}
          </Svg>
        </Animated.View>
        <LinearGradient
          colors={[colors.bg, 'rgba(6,7,11,0)']}
          style={[StyleSheet.absoluteFill, { height: '55%' }]}
        />
      </View>
      <LinearGradient
        colors={['rgba(139,92,246,0.18)', 'rgba(139,92,246,0)']}
        style={styles.glow}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { position: 'absolute', left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  glow: { position: 'absolute', top: 0, left: 0, right: 0, height: 260 },
});
