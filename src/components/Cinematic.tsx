import React, { createContext, useContext } from 'react';
import { ImageSourcePropType, StyleSheet, Text, TextStyle, View, ViewStyle, useWindowDimensions } from 'react-native';
import Animated, {
  Extrapolation,
  SharedValue,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts } from '../theme';

type Ctx = { scrollY: SharedValue<number>; y: SharedValue<number>; H: number };
const ChapterCtx = createContext<Ctx | null>(null);

function useChapter() {
  const c = useContext(ChapterCtx);
  if (!c) throw new Error('useChapter fora de um Chapter');
  return c;
}

export function useLayoutSizes() {
  const { width, height } = useWindowDimensions();
  const big = width >= 900;
  return { width, height, big, pad: big ? 72 : 28 };
}

type ChapterProps = {
  scrollY: SharedValue<number>;
  /** Altura da janela (viewport). */
  height: number;
  /** Multiplicador da altura da secção (1 = ecrã inteiro). */
  factor?: number;
  image?: ImageSourcePropType;
  /** Empurra o motivo da foto para a direita (0.1 = 10% da largura). */
  imageShift?: number;
  /** Cor do brilho quando não há imagem. */
  glow?: string;
  /** Numeral gigante em segundo plano. */
  ghost?: string;
  justify?: 'flex-end' | 'center' | 'flex-start';
  /** Em ecrãs largos, foto vertical ao lado em vez de a ocupar tudo. */
  split?: boolean;
  side?: 'left' | 'right';
  /** Escurece o lado do texto (para fotos com muito detalhe). */
  shade?: boolean;
  children: React.ReactNode;
};

// Secção de ecrã inteiro: imagem a sangrar até às margens com parallax,
// gradientes para legibilidade e fusão suave com as secções vizinhas.
export function Chapter({
  scrollY,
  height,
  factor = 1,
  image,
  imageShift = 0,
  glow = colors.violet,
  ghost,
  justify = 'flex-end',
  split,
  side = 'right',
  shade,
  children,
}: ChapterProps) {
  const { big, pad } = useLayoutSizes();
  const y = useSharedValue(0);
  const Hs = height * factor;
  const isSplit = !!(big && split && image);

  const imgStyle = useAnimatedStyle(() => {
    const p = scrollY.value - y.value;
    return {
      transform: [
        { translateY: p * 0.12 },
        { scale: interpolate(p, [-height, 0, height], [1.1, 1.03, 1], Extrapolation.CLAMP) },
      ],
    };
  });

  // Aproxima a secção que entra (0.96 -> 1) e deixa a que sai crescer e esbater (1 -> 1.2),
  // como se a página viesse ao encontro de quem vê e a anterior se afastasse.
  const zoomStyle = useAnimatedStyle(() => {
    const p = scrollY.value - y.value;
    const scale =
      p < 0
        ? interpolate(p, [-height, 0], [0.96, 1], Extrapolation.CLAMP)
        : interpolate(p, [0, height], [1, 1.2], Extrapolation.CLAMP);
    const opacity =
      p < 0
        ? interpolate(p, [-height, -height * 0.35], [0, 1], Extrapolation.CLAMP)
        : interpolate(p, [height * 0.35, height * 0.95], [1, 0], Extrapolation.CLAMP);
    return { opacity, transform: [{ scale }] };
  });

  const ghostStyle = useAnimatedStyle(() => {
    const p = scrollY.value - y.value;
    return { transform: [{ translateY: p * -0.25 }] };
  });

  return (
    <ChapterCtx.Provider value={{ scrollY, y, H: height }}>
      <View
        style={{ height: Hs, overflow: 'hidden', backgroundColor: colors.bg }}
        onLayout={(e) => {
          y.value = e.nativeEvent.layout.y;
        }}
      >
        {!image ? (
          <LinearGradient
            colors={[withAlpha(glow, 0.28), 'rgba(6,7,11,0)']}
            start={{ x: 0.1, y: 0 }}
            end={{ x: 0.9, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        ) : null}

        <Animated.View style={[StyleSheet.absoluteFill, zoomStyle]}>
        {image && !isSplit ? (
          <Animated.Image
            source={image}
            resizeMode="cover"
            style={[
              { position: 'absolute', left: 0, width: `${100 + imageShift * 100}%`, top: -0.15 * Hs, height: 1.3 * Hs },
              imgStyle,
            ]}
          />
        ) : null}

        {image && isSplit ? (
          <View style={{ position: 'absolute', top: 0, bottom: 0, [side]: 0, width: '48%', overflow: 'hidden' }}>
            <Animated.Image
              source={image}
              resizeMode="cover"
              style={[
                { position: 'absolute', left: 0, width: '100%', top: -0.15 * Hs, height: 1.3 * Hs },
                imgStyle,
              ]}
            />
            <LinearGradient
              colors={side === 'right' ? [colors.bg, 'rgba(6,7,11,0)'] : ['rgba(6,7,11,0)', colors.bg]}
              start={side === 'right' ? { x: 0, y: 0 } : { x: 0.55, y: 0 }}
              end={side === 'right' ? { x: 0.45, y: 0 } : { x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </View>
        ) : null}

        {ghost ? (
          <Animated.Text
            style={[
              {
                position: 'absolute',
                right: pad - 10,
                top: Hs * 0.08,
                fontFamily: fonts.light,
                fontSize: big ? 380 : 220,
                lineHeight: big ? 380 : 220,
                color: 'rgba(255,255,255,0.05)',
              },
              ghostStyle,
            ]}
          >
            {ghost}
          </Animated.Text>
        ) : null}

        {image && !isSplit ? (
          <LinearGradient
            colors={['rgba(6,7,11,0.10)', 'rgba(6,7,11,0.28)', 'rgba(6,7,11,0.9)']}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        {image && shade ? (
          big ? (
            <LinearGradient
              colors={['rgba(6,7,11,0.92)', 'rgba(6,7,11,0.7)', 'rgba(6,7,11,0)']}
              locations={[0, 0.5, 0.85]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          ) : (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(6,7,11,0.5)' }]} />
          )
        ) : null}
        <LinearGradient
          colors={[colors.bg, 'rgba(6,7,11,0)']}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, height: Hs * 0.16 }}
        />
        <LinearGradient
          colors={['rgba(6,7,11,0)', colors.bg]}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: Hs * 0.16 }}
        />

        <View
          style={{
            flex: 1,
            justifyContent: justify,
            paddingHorizontal: pad,
            paddingTop: 110,
            paddingBottom: 150,
          }}
        >
          <View
            style={{
              width: '100%',
              maxWidth: 1100,
              alignSelf: 'center',
              paddingRight: isSplit && side === 'right' ? '48%' : 0,
              paddingLeft: isSplit && side === 'left' ? '48%' : 0,
            }}
          >
            {children}
          </View>
        </View>
        </Animated.View>
      </View>
    </ChapterCtx.Provider>
  );
}

// Entra de baixo a aparecer quando a secção chega ao ecrã, e esbate à saída.
export function Rise({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: ViewStyle;
}) {
  const { scrollY, y, H } = useChapter();
  const s = useAnimatedStyle(() => {
    const p = scrollY.value - y.value;
    const a = -H * (0.9 - delay);
    const b = -H * (0.5 - delay);
    const enter = interpolate(p, [a, b], [0, 1], Extrapolation.CLAMP);
    const exit = interpolate(p, [H * 0.35, H * 0.85], [1, 0], Extrapolation.CLAMP);
    return {
      opacity: enter * exit,
      transform: [{ translateY: interpolate(p, [a, b], [40, 0], Extrapolation.CLAMP) }],
    };
  });
  return <Animated.View style={[style, s]}>{children}</Animated.View>;
}

function Word({ text, i, n, prog, style }: { text: string; i: number; n: number; prog: SharedValue<number>; style: TextStyle }) {
  const s = useAnimatedStyle(() => {
    const start = (i / n) * 0.82;
    return { opacity: interpolate(prog.value, [start, start + 0.1], [0.14, 1], Extrapolation.CLAMP) };
  });
  return <Animated.Text style={[style, s]}>{text}</Animated.Text>;
}

// Texto que se acende palavra a palavra à medida que se faz scroll.
export function RevealText({ text, style }: { text: string; style: TextStyle }) {
  const { scrollY, y, H } = useChapter();
  const prog = useDerivedValue(() =>
    interpolate(scrollY.value - y.value, [-H * 0.7, H * 0.1], [0, 1], Extrapolation.CLAMP),
  );
  const words = text.split(/\s+/).filter(Boolean);
  const gap = (style.fontSize ?? 30) * 0.28;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {words.map((w, i) => (
        <Word key={i} text={w} i={i} n={words.length} prog={prog} style={{ ...style, marginRight: gap }} />
      ))}
    </View>
  );
}

// Contentor de scroll com barra de progresso. Os filhos recebem scrollY e a altura da janela.
export function Scroller({
  children,
}: {
  children: (scrollY: SharedValue<number>, height: number) => React.ReactNode;
}) {
  const { height } = useLayoutSizes();
  const scrollY = useSharedValue(0);
  const maxScroll = useSharedValue(1);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });
  return (
    <View style={{ flex: 1 }}>
      <ProgressBar scrollY={scrollY} max={maxScroll} />
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={(_, h) => {
          maxScroll.value = h - height;
        }}
      >
        {children(scrollY, height)}
      </Animated.ScrollView>
    </View>
  );
}

export function ProgressBar({ scrollY, max }: { scrollY: SharedValue<number>; max: SharedValue<number> }) {
  const s = useAnimatedStyle(() => ({
    width: `${Math.min(100, Math.max(0, (scrollY.value / Math.max(1, max.value)) * 100))}%`,
  }));
  return (
    <View pointerEvents="none" style={styles.barTrack}>
      <Animated.View style={[styles.bar, s]} />
    </View>
  );
}

function withAlpha(hex: string, a: number) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export const T = StyleSheet.create({
  label: {
    fontFamily: fonts.mono,
    fontSize: 14,
    letterSpacing: 2.2,
    color: '#C5CCDB',
    textShadowColor: 'rgba(0,0,0,0.65)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 19,
    lineHeight: 31,
    color: '#EEF1F7',
    maxWidth: 480,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 10,
  },
});

const styles = StyleSheet.create({
  barTrack: { position: 'absolute', top: 0, left: 0, right: 0, height: 2, zIndex: 20 },
  bar: { height: 2, backgroundColor: colors.violet },
});