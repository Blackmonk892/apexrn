import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  BrutalSurface,
  Button,
  Chip,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  SearchBar,
  SearchIcon,
  Tabs,
  TabsList,
  TabsTrigger,
  Text,
  spacing,
  useTheme,
} from '@apexrn/ui';

import { FILTER_CATEGORIES, formatMoney, type Transaction, type TxCategory } from './data';
import { TransactionList } from './transaction-row';

type Direction = 'all' | 'in' | 'out';

export function ActivityPage({ transactions }: { transactions: Transaction[] }) {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState<Direction>('all');
  const [category, setCategory] = useState<TxCategory | null>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return transactions.filter((tx) => {
      if (direction === 'in' && tx.cents < 0) return false;
      if (direction === 'out' && tx.cents > 0) return false;
      if (category && tx.category !== category) return false;
      return !needle || tx.merchant.toLowerCase().includes(needle);
    });
  }, [transactions, query, direction, category]);

  const total = results.filter((tx) => tx.status !== 'declined').reduce((sum, tx) => sum + tx.cents, 0);
  const filtered = query.trim() !== '' || direction !== 'all' || category !== null;

  const reset = () => {
    setQuery('');
    setDirection('all');
    setCategory(null);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <SearchBar
        value={query}
        onValueChange={setQuery}
        placeholder="Search merchants or people"
        accessibilityLabel="Search transactions"
      />

      <Tabs value={direction} onValueChange={(v) => setDirection(v as Direction)}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="in">Money in</TabsTrigger>
          <TabsTrigger value="out">Money out</TabsTrigger>
        </TabsList>
      </Tabs>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.xs, paddingRight: spacing.sm }}
      >
        {FILTER_CATEGORIES.map((c) => (
          <Chip
            key={c}
            label={c}
            selected={category === c}
            onSelectedChange={(on) => setCategory(on ? c : null)}
          />
        ))}
      </ScrollView>

      {results.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>{(c) => <SearchIcon size={28} color={c} />}</EmptyStateIcon>
          <EmptyStateTitle>No matching transactions</EmptyStateTitle>
          <EmptyStateDescription>
            Nothing in the last 30 days matches these filters. Older activity is in your monthly statements.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button variant="outline" onPress={reset}>
              Clear filters
            </Button>
          </EmptyStateActions>
        </EmptyState>
      ) : (
        <View style={{ gap: spacing.sm }}>
          <View style={styles.summary}>
            <Text variant="label" tone="muted">
              {results.length} {results.length === 1 ? 'transaction' : 'transactions'}
            </Text>
            {filtered ? (
              <Text variant="mono" tone="muted">
                Net {total < 0 ? '−' : '+'}
                {formatMoney(total)}
              </Text>
            ) : null}
          </View>
          <BrutalSurface pressable={false} elevation="card" backgroundColor={colors.background}>
            <TransactionList items={results} />
          </BrutalSurface>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
});
