import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  BrutalSurface,
  Button,
  Card,
  Skeleton,
  Text,
  spacing,
  useTheme,
  useToast,
} from '@apexrn/ui';

import { ACCOUNT, formatMoney, type Transaction } from './data';
import { TransactionList } from './transaction-row';

interface HomePageProps {
  balanceCents: number;
  transactions: Transaction[];
  loading: boolean;
  onSend: () => void;
  onSeeAll: () => void;
}

export function HomePage({ balanceCents, transactions, loading, onSend, onSeeAll }: HomePageProps) {
  const { colors } = useTheme();
  const toast = useToast();
  const pendingCents = transactions
    .filter((tx) => tx.status === 'pending')
    .reduce((sum, tx) => sum + Math.abs(tx.cents), 0);

  return (
    <View style={{ gap: spacing.xl }}>
      {loading ? (
        <View style={{ gap: spacing.md }} accessibilityLabel="Loading balance">
          <Skeleton height={140} />
          <Skeleton height={48} width="70%" />
        </View>
      ) : (
        <Card>
          <View style={{ gap: spacing.xs }}>
            <Text variant="label" tone="muted">
              Available balance
            </Text>
            <Text variant="display">{formatMoney(balanceCents)}</Text>
            <Text variant="mono" tone="muted">
              Checking ···· {ACCOUNT.last4}
              {pendingCents > 0 ? `  ·  ${formatMoney(pendingCents)} pending` : ''}
            </Text>
          </View>
        </Card>
      )}

      <View style={[styles.actions, { gap: spacing.sm }]}>
        <Button onPress={onSend} disabled={loading} style={styles.action}>
          Send
        </Button>
        <Button
          variant="outline"
          disabled={loading}
          style={styles.action}
          onPress={() => toast({ title: 'Request link copied', description: 'pay.wallet.app/maya-okafor' })}
        >
          Request
        </Button>
        <Button
          variant="outline"
          disabled={loading}
          style={styles.action}
          onPress={() => toast({ title: 'Top up started', description: 'Chase ···· 2290 will be debited in 1–2 days.' })}
        >
          Top up
        </Button>
      </View>

      <View style={{ gap: spacing.md }}>
        <View style={styles.headingRow}>
          <Text variant="title" accessibilityRole="header">
            Recent activity
          </Text>
          <Button variant="ghost" size="sm" onPress={onSeeAll} disabled={loading}>
            See all
          </Button>
        </View>
        {loading ? (
          <View style={{ gap: spacing.sm }} accessibilityLabel="Loading transactions">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} height={56} />
            ))}
          </View>
        ) : (
          <BrutalSurface pressable={false} elevation="card" backgroundColor={colors.background}>
            <TransactionList items={transactions.slice(0, 5)} />
          </BrutalSurface>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row' },
  action: { flex: 1, alignSelf: 'stretch' },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
