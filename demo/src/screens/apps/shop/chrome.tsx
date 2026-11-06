import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, AppBarAction, Text, spacing, useTheme, type AppBarProps } from '@apexrn/ui';

import { SWATCH, type Swatch } from './data';

/** The app's top bar: back on the left, theme switch on the right. */
export function ShopBar(props: Pick<AppBarProps, 'title' | 'subtitle' | 'onBack' | 'size'>) {
  const insets = useSafeAreaInsets();
  const { isDark, toggleTheme } = useTheme();

  return (
    <AppBar
      {...props}
      topInset={insets.top}
      trailing={
        <AppBarAction
          label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          onPress={toggleTheme}
          // The library ships no sun/moon glyph; a half-filled circle reads as "contrast".
          icon={(color) => (
            <Text variant="strong" tone="inherit" style={{ color }}>
              {isDark ? '◑' : '◐'}
            </Text>
          )}
        />
      }
    />
  );
}

/** Stand-in product photo: a flat block in the colourway's theme role with a caption. */
export function ProductShot({ swatch, caption, height }: { swatch: Swatch; caption: string; height: number }) {
  const { colors } = useTheme();
  const { fill, ink } = SWATCH[swatch];

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ height, backgroundColor: colors[fill], justifyContent: 'flex-end', padding: spacing.md }}
    >
      <Text variant="label" tone="inherit" style={{ color: colors[ink] }}>
        {caption}
      </Text>
    </View>
  );
}

/** Label/amount row for order totals. */
export function TotalRow({ label, amount, strong = false }: { label: string; amount: string; strong?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: spacing.md }}>
      <Text variant={strong ? 'strong' : 'body'} tone={strong ? 'default' : 'muted'}>
        {label}
      </Text>
      <Text variant={strong ? 'title' : 'mono'}>{amount}</Text>
    </View>
  );
}
