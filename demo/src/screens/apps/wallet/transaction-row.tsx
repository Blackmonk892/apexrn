import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Badge, ListItem, Separator, Text, spacing, useTheme } from '@apexrn/ui';

import { STATUS_BADGE, formatSigned, type Transaction } from './data';

export function TransactionRow({ tx }: { tx: Transaction }) {
  const { colors } = useTheme();
  const badge = STATUS_BADGE[tx.status];
  const incoming = tx.cents > 0;

  return (
    <ListItem
      title={tx.merchant}
      description={`${tx.category} · ${tx.date}`}
      leading={<Avatar name={tx.merchant} size="sm" />}
      trailing={
        <View style={[styles.trailing, { gap: spacing.xs }]}>
          <Text
            variant="mono"
            tone="inherit"
            // Declined money never moved, so it reads as muted rather than as a debit.
            style={{ color: tx.status === 'declined' ? colors.mutedForeground : colors.foreground, fontWeight: incoming ? '800' : '500' }}
            accessibilityLabel={`${incoming ? 'Received' : 'Spent'} ${formatSigned(tx.cents).slice(1)}`}
          >
            {formatSigned(tx.cents)}
          </Text>
          {badge ? <Badge variant={badge.variant} label={badge.label} /> : null}
        </View>
      }
    />
  );
}

export function TransactionList({ items }: { items: Transaction[] }) {
  return (
    <View>
      {items.map((tx, i) => (
        <View key={tx.id}>
          {i > 0 ? <Separator /> : null}
          <TransactionRow tx={tx} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  trailing: { alignItems: 'flex-end' },
});
