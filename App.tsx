import React, { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono';
import { colors, TRANSITION_EASING, TRANSITION_MS } from './src/theme';
import { LangProvider } from './src/i18n';
import { HorizonGrid } from './src/components/HorizonGrid';
import { Dock } from './src/components/Dock';
import { Home } from './src/screens/Home';
import { About } from './src/screens/About';
import { Experience } from './src/screens/Experience';
import { Projects } from './src/screens/Projects';
import { Contact } from './src/screens/Contact';
import {
  CormorantGaramond_300Light,
  CormorantGaramond_300Light_Italic,
  CormorantGaramond_400Regular,
  CormorantGaramond_500Medium,
} from '@expo-google-fonts/cormorant-garamond';

// Cada ecrã anima opacidade, escala e blur com a mesma curva do site de referência (900 ms).
function Page({
  index,
  tab,
  wide,
  children,
}: {
  index: number;
  tab: number;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const active = tab === index;
  const progress = useDerivedValue(() =>
    withTiming(active ? 1 : 0, { duration: TRANSITION_MS, easing: TRANSITION_EASING }),
  );
  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.96 + 0.04 * progress.value }],
    ...(Platform.OS === 'ios' ? {} : { filter: [{ blur: 12 * (1 - progress.value) }] }),
  }));
    return (
    <Animated.View style={[StyleSheet.absoluteFill, style]} pointerEvents={active ? 'auto' : 'none'}>
      <View style={wide ? styles.wide : styles.frame}>{children}</View>
    </Animated.View>
  );
}

export default function App() {
  const [loaded] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    JetBrainsMono_500Medium,
    CormorantGaramond_300Light,
    CormorantGaramond_300Light_Italic,
    CormorantGaramond_400Regular,
    CormorantGaramond_500Medium,
  });
  const [tab, setTab] = useState(0);
  const tabValue = useSharedValue(0);

  const go = (n: number) => {
    setTab(n);
    tabValue.value = withTiming(n, { duration: TRANSITION_MS, easing: TRANSITION_EASING });
  };

  if (!loaded) return <View style={styles.root} />;

  return (
    <LangProvider>
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar style="light" />
        <HorizonGrid tab={tabValue} />
        <Page index={0} tab={tab} wide><Home onGo={go} /></Page>
        <Page index={1} tab={tab} wide><About /></Page>
        <Page index={2} tab={tab} wide><Experience /></Page>
        <Page index={3} tab={tab} wide><Projects /></Page>
        <Page index={4} tab={tab} wide><Contact /></Page>
        <Dock tab={tab} onChange={go} />
      </View>
    </SafeAreaProvider>
    </LangProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  frame: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  wide: { flex: 1, width: '100%' },
});
