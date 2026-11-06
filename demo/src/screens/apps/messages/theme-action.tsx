import React from 'react';
import { AppBarAction, Text, useTheme } from '@apexrn/ui';

// The icon set has no sun/moon glyph, so the action names the theme it switches to.
export function ThemeAction() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <AppBarAction
      label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onPress={toggleTheme}
      icon={(color) => (
        <Text variant="label" tone="inherit" style={{ color }}>
          {isDark ? 'Lt' : 'Dk'}
        </Text>
      )}
    />
  );
}
