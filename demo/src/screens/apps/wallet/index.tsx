import React, { useCallback, useEffect, useState } from 'react';
import { BackHandler, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppBar,
  AppBarAction,
  BellIcon,
  BottomNav,
  BottomNavItem,
  HomeIcon,
  Text,
  Toaster,
  UserIcon,
  spacing,
  useTheme,
} from '@apexrn/ui';

import { ActivityPage } from './activity-page';
import { CardsPage } from './cards-page';
import { ConfirmPage } from './confirm-page';
import { ACCOUNT, OPENING_BALANCE_CENTS, TRANSACTIONS, type Transaction } from './data';
import { HomePage } from './home-page';
import { SendPage, type Transfer } from './send-page';

type Tab = 'home' | 'activity' | 'cards';
type Page = { name: 'tabs' } | { name: 'send' } | { name: 'confirm'; transfer: Transfer };

const TAB_TITLES: Record<Tab, string> = { home: 'Wallet', activity: 'Activity', cards: 'Cards' };

export default function WalletApp({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.fill}>
      <Toaster topInset={insets.top}>
        <WalletShell onBack={onBack} />
      </Toaster>
    </View>
  );
}

function WalletShell({ onBack }: { onBack: () => void }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const [stack, setStack] = useState<Page[]>([{ name: 'tabs' }]);
  const [tab, setTab] = useState<Tab>('home');
  const [loading, setLoading] = useState(true);
  const [balanceCents, setBalanceCents] = useState(OPENING_BALANCE_CENTS);
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);
  const [frozen, setFrozen] = useState(false);

  const page = stack[stack.length - 1];
  const push = (next: Page) => setStack((s) => [...s, next]);
  const pop = useCallback(() => {
    if (stack.length > 1) setStack((s) => s.slice(0, -1));
    else onBack();
  }, [stack.length, onBack]);

  // Simulates the first balance fetch; later visits to Home reuse the loaded data.
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      pop();
      return true;
    });
    return () => sub.remove();
  }, [pop]);

  const recordTransfer = (transfer: Transfer) => {
    setBalanceCents((b) => b - transfer.cents);
    setTransactions((list) => [
      {
        id: `sent-${Date.now()}`,
        merchant: transfer.recipient.name,
        category: 'Transfers',
        cents: -transfer.cents,
        date: 'Just now',
        status: 'settled',
      },
      ...list,
    ]);
  };

  const finish = () => {
    setStack([{ name: 'tabs' }]);
    setTab('home');
  };

  const title = page.name === 'tabs' ? TAB_TITLES[tab] : page.name === 'send' ? 'Send money' : 'Confirm transfer';
  const subtitle = page.name === 'tabs' && tab === 'home' ? ACCOUNT.holder : undefined;
  const onTabs = page.name === 'tabs';

  let body: React.ReactNode;
  if (page.name === 'send') {
    body = (
      <SendPage
        balanceCents={balanceCents}
        bottomInset={insets.bottom}
        onContinue={(transfer) => push({ name: 'confirm', transfer })}
      />
    );
  } else if (page.name === 'confirm') {
    body = <ConfirmPage transfer={page.transfer} onSent={recordTransfer} onDone={finish} />;
  } else if (tab === 'activity') {
    body = <ActivityPage transactions={transactions} />;
  } else if (tab === 'cards') {
    body = <CardsPage frozen={frozen} onFrozenChange={setFrozen} transactions={transactions} />;
  } else {
    body = (
      <HomePage
        balanceCents={balanceCents}
        transactions={transactions}
        loading={loading}
        onSend={() => push({ name: 'send' })}
        onSeeAll={() => setTab('activity')}
      />
    );
  }

  return (
    <View style={[styles.fill, { backgroundColor: colors.background }]}>
      <AppBar
        title={title}
        subtitle={subtitle}
        onBack={pop}
        backLabel={stack.length > 1 ? 'Go back' : 'Exit wallet'}
        topInset={insets.top}
        trailing={
          <AppBarAction
            label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onPress={toggleTheme}
            icon={(c) => (
              <Text variant="label" tone="inherit" style={{ color: c }}>
                {isDark ? 'Lt' : 'Dk'}
              </Text>
            )}
          />
        }
      />
      <ScrollView
        // Keyed by page so each page opens scrolled to the top.
        key={onTabs ? tab : page.name}
        style={styles.fill}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: (onTabs ? 0 : insets.bottom) + spacing['2xl'],
        }}
      >
        {body}
      </ScrollView>
      {onTabs ? (
        <BottomNav value={tab} onValueChange={(v) => setTab(v as Tab)} bottomInset={insets.bottom}>
          <BottomNavItem value="home" label="Home" icon={(c) => <HomeIcon size={22} color={c} />} />
          <BottomNavItem value="activity" label="Activity" icon={(c) => <BellIcon size={22} color={c} />} />
          <BottomNavItem value="cards" label="Cards" icon={(c) => <UserIcon size={22} color={c} />} />
        </BottomNav>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
