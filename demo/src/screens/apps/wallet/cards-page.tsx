import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  BrutalSurface,
  Button,
  Card,
  ChevronDownIcon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  ListItem,
  Progress,
  Separator,
  Switch,
  Text,
  spacing,
  useTheme,
  useToast,
} from '@apexrn/ui';

import { ACCOUNT, formatMoney, type Transaction } from './data';

interface CardsPageProps {
  frozen: boolean;
  onFrozenChange: (frozen: boolean) => void;
  transactions: Transaction[];
}

export function CardsPage({ frozen, onFrozenChange, transactions }: CardsPageProps) {
  const { colors } = useTheme();
  const toast = useToast();
  const [online, setOnline] = useState(true);
  const [contactless, setContactless] = useState(true);
  const [abroad, setAbroad] = useState(false);

  const spentCents = transactions
    .filter((tx) => tx.cents < 0 && tx.status !== 'declined' && tx.category !== 'Transfers')
    .reduce((sum, tx) => sum - tx.cents, 0);

  const setFrozen = (next: boolean) => {
    onFrozenChange(next);
    if (next) toast.warning('Card frozen', 'New purchases will be declined until you unfreeze it.');
    else toast.success('Card unfrozen', 'Your card works again everywhere.');
  };

  return (
    <View style={{ gap: spacing.xl }}>
      <Card
        variant={frozen ? 'warning' : 'default'}
        statusLabel={frozen ? 'Frozen' : undefined}
      >
        <View style={{ gap: spacing.lg }}>
          <View style={styles.row}>
            <Text variant="strong">Visa Debit</Text>
            <Text variant="label" tone="muted">
              Physical
            </Text>
          </View>
          <Text variant="title" style={styles.number}>
            ····  ····  ····  {ACCOUNT.last4}
          </Text>
          <View style={styles.row}>
            <Text variant="mono">{ACCOUNT.holder.toUpperCase()}</Text>
            <Text variant="mono" tone="muted">
              EXP {ACCOUNT.expiry}
            </Text>
          </View>
        </View>
      </Card>

      <View style={[styles.row, { gap: spacing.sm }]}>
        <Text variant="title" accessibilityRole="header">
          Card controls
        </Text>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              icon={(c) => <ChevronDownIcon size={16} color={c} />}
              iconPosition="right"
              accessibilityHint="Opens card actions"
            >
              Manage
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem
              label="Show card details"
              description="Number, expiry and CVC"
              disabled={frozen}
              onSelect={() => toast({ title: 'Card number copied', description: 'Details hide again in 30 seconds.' })}
            />
            <DropdownMenuItem label="Change PIN" onSelect={() => toast('PIN reset code sent by SMS')} />
            <DropdownMenuItem
              label="Order replacement"
              description="Arrives in 5–7 business days"
              onSelect={() => toast.success('Replacement ordered', `Ships to ${ACCOUNT.holder}, 1840 Fell St.`)}
            />
            <DropdownMenuItem
              label="Report lost or stolen"
              destructive
              onSelect={() => {
                onFrozenChange(true);
                toast.error('Card reported stolen', 'We froze it and will mail a new number.');
              }}
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </View>

      <BrutalSurface pressable={false} elevation="card" backgroundColor={colors.background}>
        <ListItem
          title="Freeze card"
          description="Decline all new purchases"
          trailing={<Switch checked={frozen} onCheckedChange={setFrozen} accessibilityLabel="Freeze card" />}
        />
        <Separator />
        <ListItem
          title="Online payments"
          description="Shops, subscriptions, apps"
          disabled={frozen}
          trailing={
            <Switch checked={online} onCheckedChange={setOnline} disabled={frozen} accessibilityLabel="Online payments" />
          }
        />
        <Separator />
        <ListItem
          title="Contactless"
          description="Tap to pay in stores"
          disabled={frozen}
          trailing={
            <Switch checked={contactless} onCheckedChange={setContactless} disabled={frozen} accessibilityLabel="Contactless" />
          }
        />
        <Separator />
        <ListItem
          title="Use abroad"
          description="Charges outside the US"
          disabled={frozen}
          trailing={<Switch checked={abroad} onCheckedChange={setAbroad} disabled={frozen} accessibilityLabel="Use abroad" />}
        />
      </BrutalSurface>

      <View style={{ gap: spacing.sm }}>
        <Progress
          value={spentCents}
          max={ACCOUNT.monthlyLimitCents}
          label="November spending"
        />
        <Text variant="mono" tone="muted">
          {formatMoney(spentCents)} of {formatMoney(ACCOUNT.monthlyLimitCents)} monthly limit
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  number: { letterSpacing: 2 },
});
