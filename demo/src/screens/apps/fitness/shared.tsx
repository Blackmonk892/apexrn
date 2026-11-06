import { AppBar, AppBarAction, Text, useTheme } from '@apexrn/ui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// The library ships no sun/moon icon, so the toggle uses a half-filled circle glyph.
function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <AppBarAction
      label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      active={isDark}
      onPress={toggleTheme}
      icon={(color) => (
        <Text variant="strong" tone="inherit" style={{ color }}>
          ◐
        </Text>
      )}
    />
  );
}

export function TopBar({ title, subtitle, onBack }: { title: string; subtitle?: string; onBack: () => void }) {
  const insets = useSafeAreaInsets();
  return <AppBar title={title} subtitle={subtitle} onBack={onBack} topInset={insets.top} trailing={<ThemeToggle />} />;
}
