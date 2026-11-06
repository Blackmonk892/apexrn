import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  Card,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Text,
  spacing,
  useToast,
} from '@apexrn/ui';

import { comparison, plans, storage } from './data';

const CURRENT_PLAN = 'pro';

export function SubscriptionPage() {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const [plan, setPlan] = useState(CURRENT_PLAN);
  const chosen = plans.find((p) => p.id === plan);
  const freeGb = storage.totalGb - storage.usedGb;

  return (
    <>
      <View style={{ gap: spacing.sm }}>
        <Progress
          value={storage.usedGb}
          max={storage.totalGb}
          label={`Storage · ${storage.usedGb} of ${storage.totalGb} GB used`}
        />
        <Text variant="mono" tone="muted">
          {`${freeGb.toFixed(1)} GB left. Images are 82% of it.`}
        </Text>
      </View>

      <RadioGroup value={plan} onValueChange={setPlan} accessibilityLabel="Plan" style={{ gap: spacing.md }}>
        {plans.map((p) => (
          <Card key={p.id}>
            <View style={{ gap: spacing.sm }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
                <RadioGroupItem value={p.id} label={p.name} style={{ flexShrink: 1 }} />
                {p.id === CURRENT_PLAN ? <Badge variant="primary" label="Current" /> : null}
              </View>
              <Text variant="title">
                {p.price} <Text variant="mono" tone="muted">{p.period}</Text>
              </Text>
              <Text tone="muted">{p.blurb}</Text>
            </View>
          </Card>
        ))}
      </RadioGroup>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Compare plans</Button>
        </SheetTrigger>
        <SheetContent sheetHeight={560} bottomInset={insets.bottom}>
          <SheetHeader>
            <SheetTitle>Plan comparison</SheetTitle>
          </SheetHeader>
          <ScrollView style={{ flex: 1 }}>
            <ComparisonRow cells={['', 'Free', 'Pro', 'Team']} label="Free, Pro and Team plans" header />
            {comparison.map((row) => (
              <View key={row.feature}>
                <Separator />
                <ComparisonRow
                  cells={[row.feature, row.free, row.pro, row.team]}
                  label={`${row.feature}: Free ${row.free}, Pro ${row.pro}, Team ${row.team}`}
                />
              </View>
            ))}
          </ScrollView>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Button
        disabled={plan === CURRENT_PLAN}
        onPress={() => toast.success(`Switched to ${chosen?.name}`, 'The new price applies from your next bill on 14 Dec.')}
      >
        {plan === CURRENT_PLAN ? 'This is your plan' : `Switch to ${chosen?.name}`}
      </Button>
    </>
  );
}

function ComparisonRow({ cells, label, header = false }: { cells: string[]; label: string; header?: boolean }) {
  return (
    <View
      style={{ flexDirection: 'row', paddingVertical: spacing.sm, gap: spacing.sm }}
      accessible
      accessibilityLabel={label}
      accessibilityRole={header ? 'header' : undefined}
    >
      {cells.map((cell, i) => (
        <Text
          key={i}
          variant={header ? 'label' : i === 0 ? 'strong' : 'mono'}
          style={{ flex: i === 0 ? 1.4 : 1 }}
        >
          {cell}
        </Text>
      ))}
    </View>
  );
}
