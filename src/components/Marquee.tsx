import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors, fonts } from '../theme';

export function Marquee({ items }: { items: string[] }) {
  const x = useSharedValue(0);
  const [w, setW] = useState(0);

  useEffect(() => {
    if (!w) return;
    x.value = 0;
    x.value = withRepeat(withTiming(-w, { duration: w * 28, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(x);
  }, [w, x]);

  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  const row = (
    <View style={styles.row}>
      {items.map((t, i) => (
        <Text key={i} style={styles.item}>
          {t}
        </Text>
      ))}
    </View>
  );

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.track, style]}>
        <View style={styles.row} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
          {items.map((t, i) => (
            <Text key={i} style={styles.item}>
              {t}
            </Text>
          ))}
        </View>
        {row}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.line,
    paddingVertical: 16,
  },
  track: { flexDirection: 'row', alignSelf: 'flex-start' },
  row: { flexDirection: 'row', flexShrink: 0 },
  item: {
    fontFamily: fonts.mono,
    fontSize: 13,
    letterSpacing: 1.6,
    color: colors.muted,
    paddingRight: 36,
  },
});