import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { profile } from '../data';
import { useLang } from '../i18n';
import { Chapter, Rise, Scroller, T, useLayoutSizes } from '../components/Cinematic';

// Tira os [parênteses retos] só para mostrar.
const clean = (s: string) => s.replace(/[\[\]]/g, '').trim();

export function Contact() {
  const { big } = useLayoutSizes();
  const { t, content } = useLang();
  const contacts = content.contacts;
  const h1 = big ? 112 : 50;

  return (
    <Scroller>
      {(scrollY, height) => (
        <Chapter scrollY={scrollY} height={height} justify="center" glow={colors.cyan}>
          <Rise>
            <Text style={T.label}>{t.contactLabel}</Text>
            <Text style={[styles.h1, { fontSize: h1, lineHeight: h1 * 1.02 }]}>
              {t.contactA}{'\n'}
              <Text style={{ fontFamily: fonts.serifItalic }}>{t.contactB}</Text>
            </Text>
          </Rise>
          <View style={{ marginTop: 40 }}>
            {contacts.map((c, i) => (
              <Rise key={c.label} delay={0.05 + i * 0.04}>
                <Pressable
                  disabled={!c.url}
                  onPress={() => c.url && Linking.openURL(c.url)}
                  style={({ pressed }) => [styles.contact, pressed && { opacity: 0.6 }]}
                >
                  <Text style={T.label}>{c.label}</Text>
                  <Text style={[styles.contactValue, { fontSize: big ? 30 : 17 }]}>
                    {clean(c.value)}
                    {c.url ? '  ↗' : ''}
                  </Text>
                </Pressable>
              </Rise>
            ))}
          </View>
          <Text style={[T.label, { marginTop: 48 }]}>© {new Date().getFullYear()} {profile.name.toUpperCase()}</Text>
        </Chapter>
      )}
    </Scroller>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: fonts.serifLight, color: colors.text, letterSpacing: -1.5, marginTop: 14 },
  contact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 22,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  contactValue: { fontFamily: fonts.light, color: colors.text, flexShrink: 1, textAlign: 'right' },
});