import { useCallback, useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNav, BottomNavItem, HomeIcon, MenuIcon, Toaster, UserIcon, useTheme } from '@apexrn/ui';
import { HistoryPage } from './history';
import { LogSetPage } from './log-set';
import { ProfilePage } from './profile';
import { TodayPage } from './today';
import { WorkoutPage } from './workout';

type Tab = 'today' | 'history' | 'profile';
type Page = { name: 'tabs' } | { name: 'workout' } | { name: 'log'; exerciseId: string };

export default function FitnessApp({ onBack }: { onBack: () => void }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [stack, setStack] = useState<Page[]>([{ name: 'tabs' }]);
  const [tab, setTab] = useState<Tab>('today');

  const push = useCallback((page: Page) => setStack((s) => [...s, page]), []);
  const pop = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) pop();
      else onBack();
      return true;
    });
    return () => sub.remove();
  }, [stack.length, pop, onBack]);

  const page = stack[stack.length - 1];

  let body;
  if (page.name === 'workout') {
    body = <WorkoutPage onBack={pop} onLog={(exerciseId) => push({ name: 'log', exerciseId })} />;
  } else if (page.name === 'log') {
    body = <LogSetPage exerciseId={page.exerciseId} onBack={pop} />;
  } else {
    body = (
      <>
        <View style={styles.fill}>
          {tab === 'today' ? <TodayPage onBack={onBack} onOpenWorkout={() => push({ name: 'workout' })} /> : null}
          {tab === 'history' ? <HistoryPage onBack={onBack} /> : null}
          {tab === 'profile' ? <ProfilePage onBack={onBack} /> : null}
        </View>
        <BottomNav value={tab} onValueChange={(v) => setTab(v as Tab)} bottomInset={insets.bottom}>
          <BottomNavItem value="today" label="Today" icon={(c) => <HomeIcon color={c} />} />
          <BottomNavItem value="history" label="History" icon={(c) => <MenuIcon color={c} />} />
          <BottomNavItem value="profile" label="Profile" icon={(c) => <UserIcon color={c} />} />
        </BottomNav>
      </>
    );
  }

  return (
    <Toaster topInset={insets.top}>
      <View style={[styles.fill, { backgroundColor: colors.background }]}>{body}</View>
    </Toaster>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
