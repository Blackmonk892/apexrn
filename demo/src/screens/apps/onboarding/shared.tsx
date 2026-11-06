import React, { type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, AppBarAction, Progress, Text, spacing, useTheme } from '@apexrn/ui';

export type Page = 'welcome' | 'signup' | 'verify' | 'preferences' | 'done' | 'signin';

export interface Account {
  name: string;
  email: string;
  password: string;
  acceptedTerms: boolean;
}

export interface Preferences {
  interests: string[];
  reminders: boolean;
  goal: string;
  minutes: number;
}

export interface Nav {
  push: (page: Page) => void;
  pop: () => void;
  reset: (page: Page) => void;
  exit: () => void;
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? '';
}

// The library has no sun/moon glyph, so the toggle uses a typographic half-disc.
export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <AppBarAction
      label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onPress={toggleTheme}
      icon={(color) => (
        <Text variant="title" tone="inherit" style={{ color }}>
          {isDark ? '◑' : '◐'}
        </Text>
      )}
    />
  );
}

interface ScreenProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  backLabel?: string;
  children: ReactNode;
}

export function Screen({ title, subtitle, onBack, backLabel, children }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View style={[styles.fill, { backgroundColor: colors.background }]}>
      <AppBar
        title={title}
        subtitle={subtitle}
        onBack={onBack}
        backLabel={backLabel}
        topInset={insets.top}
        trailing={<ThemeToggle />}
      />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.fill}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            gap: spacing.lg,
            paddingTop: spacing.lg,
            paddingHorizontal: spacing.lg + Math.max(insets.left, insets.right),
            paddingBottom: spacing['2xl'] + insets.bottom,
          }}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const STEP_NAMES = ['Account', 'Verify email', 'Your reading'];

export function StepProgress({ step }: { step: 1 | 2 | 3 }) {
  return <Progress value={step} max={3} label={`Step ${step} of 3: ${STEP_NAMES[step - 1]}`} />;
}

export const styles = StyleSheet.create({
  fill: { flex: 1 },
  stretch: { alignSelf: 'stretch' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
});
