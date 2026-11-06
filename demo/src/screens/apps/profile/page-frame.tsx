import React, { type ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, AppBarAction, Text, spacing, useTheme } from '@apexrn/ui';

interface PageFrameProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  /** Second trailing action, e.g. the menu that opens the drawer. */
  action?: ReactNode;
  children: ReactNode;
}

/** AppBar with back + theme toggle over a padded, inset-aware scroll body. */
export function PageFrame({ title, subtitle, onBack, action, children }: PageFrameProps) {
  const insets = useSafeAreaInsets();
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppBar
        title={title}
        subtitle={subtitle}
        onBack={onBack}
        topInset={insets.top}
        trailing={
          <>
            <AppBarAction
              label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              // The icon set has no sun/moon glyph, so the action shows the target mode as a mono tag.
              icon={(color) => (
                <Text variant="label" style={{ color }}>
                  {isDark ? 'LT' : 'DK'}
                </Text>
              )}
              onPress={toggleTheme}
            />
            {action}
          </>
        }
      />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing['2xl'],
          gap: spacing.lg,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </View>
  );
}
