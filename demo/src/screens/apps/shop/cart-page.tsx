import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  AlertDialog,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  ListItem,
  PlusIcon,
  Separator,
  Text,
  spacing,
  useTheme,
} from '@apexrn/ui';

import { ShopBar, TotalRow } from './chrome';
import { FREE_SHIPPING_FROM, SWATCH, colourOf, findProduct, lineTotal, money, subtotal, type CartLine } from './data';

export function CartPage({
  lines,
  bottomInset,
  onBack,
  onRemove,
  onBrowse,
  onCheckout,
}: {
  lines: CartLine[];
  bottomInset: number;
  onBack: () => void;
  onRemove: (key: string) => void;
  onBrowse: () => void;
  onCheckout: () => void;
}) {
  const { colors } = useTheme();
  // The line stays set while the dialog animates out, so its copy doesn't blank mid-exit.
  const [pending, setPending] = useState<CartLine | null>(null);
  const [confirming, setConfirming] = useState(false);
  const total = subtotal(lines);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const toFree = FREE_SHIPPING_FROM - total;

  const pendingName = pending ? findProduct(pending.productId).name : '';

  return (
    <View style={{ flex: 1 }}>
      <ShopBar title="Cart" subtitle={count === 0 ? undefined : count === 1 ? '1 item' : `${count} items`} onBack={onBack} />
      {lines.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', paddingBottom: bottomInset }}>
          <EmptyState>
            <EmptyStateIcon>{(color) => <PlusIcon size={28} color={color} />}</EmptyStateIcon>
            <EmptyStateTitle>Your cart is empty</EmptyStateTitle>
            <EmptyStateDescription>New autumn pieces landed this week. Start with the Waxed Field Jacket.</EmptyStateDescription>
            <EmptyStateActions>
              <Button onPress={onBrowse}>Browse the shop</Button>
            </EmptyStateActions>
          </EmptyState>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.xl, paddingBottom: bottomInset + spacing.xl }}>
          <Card>
            {/* Rows run edge to edge inside the card, like a receipt. */}
            <View style={{ margin: -spacing.lg }}>
              {lines.map((line, i) => {
                const product = findProduct(line.productId);
                const colour = colourOf(product, line.colourId);
                return (
                  <View key={line.key}>
                    {i > 0 ? <Separator /> : null}
                    <ListItem
                      title={product.name}
                      description={`${colour.name} / ${line.size} / Qty ${line.qty}`}
                      meta={money(lineTotal(line))}
                      leading={
                        <View
                          accessibilityElementsHidden
                          importantForAccessibility="no-hide-descendants"
                          style={{ width: 40, height: 40, backgroundColor: colors[SWATCH[colour.swatch].fill] }}
                        />
                      }
                      trailing={
                        <Button
                          variant="ghost"
                          size="sm"
                          onPress={() => {
                            setPending(line);
                            setConfirming(true);
                          }}
                          accessibilityLabel={`Remove ${product.name}`}
                        >
                          Remove
                        </Button>
                      }
                    />
                  </View>
                );
              })}
            </View>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <TotalRow label="Subtotal" amount={money(total)} />
              <TotalRow label="Shipping" amount={toFree <= 0 ? 'Free' : 'At checkout'} />
              <Separator />
              <TotalRow label="Estimated total" amount={money(total)} strong />
              <Text variant="label" tone="muted">
                {toFree > 0 ? `Add ${money(toFree)} more for free standard shipping` : 'You qualify for free standard shipping'}
              </Text>
            </CardContent>
          </Card>

          <Button size="lg" onPress={onCheckout}>
            Checkout
          </Button>
        </ScrollView>
      )}

      <AlertDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Remove from cart?"
        description={`${pendingName} will be taken out of your cart. Sizes sell out, so it may not be here later.`}
        cancelText="Keep it"
        actionText="Remove"
        onAction={() => {
          if (pending) onRemove(pending.key);
        }}
      />
    </View>
  );
}
