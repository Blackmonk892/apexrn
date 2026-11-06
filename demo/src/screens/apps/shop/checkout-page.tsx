import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CheckIcon,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  Input,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Text,
  spacing,
} from '@apexrn/ui';

import { ShopBar, TotalRow } from './chrome';
import { FREE_SHIPPING_FROM, SHIPPING, colourOf, findProduct, lineTotal, money, subtotal, type CartLine } from './data';

type Field = 'name' | 'email' | 'address' | 'city' | 'postcode';

const EMPTY: Record<Field, string> = { name: '', email: '', address: '', city: '', postcode: '' };

function validate(form: Record<Field, string>): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) errors.name = 'Enter the name for the delivery.';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter an email like you@example.com.';
  if (!form.address.trim()) errors.address = 'Enter a street address.';
  if (!form.city.trim()) errors.city = 'Enter a city.';
  if (form.postcode.trim().length < 3) errors.postcode = 'Enter a postcode.';
  return errors;
}

export function CheckoutPage({
  lines,
  bottomInset,
  onBack,
  onPlaced,
}: {
  lines: CartLine[];
  bottomInset: number;
  onBack: () => void;
  onPlaced: (orderNumber: string, email: string) => void;
}) {
  const [form, setForm] = useState(EMPTY);
  const [shippingId, setShippingId] = useState(SHIPPING[0].id);
  const [submitted, setSubmitted] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const errors = validate(form);
  const shown = submitted ? errors : {};
  const items = subtotal(lines);
  const option = SHIPPING.find((s) => s.id === shippingId) ?? SHIPPING[0];
  const shipping = option.id === 'standard' && items >= FREE_SHIPPING_FROM ? 0 : option.price;
  const total = items + shipping;

  const field = (key: Field) => ({
    value: form[key],
    onChangeText: (text: string) => setForm((f) => ({ ...f, [key]: text })),
    invalid: !!shown[key],
    errorMessage: shown[key],
    required: true,
  });

  const review = () => {
    setSubmitted(true);
    if (Object.keys(errors).length === 0) setReviewOpen(true);
  };

  const place = () => {
    setPlacing(true);
    // Stands in for the payment round-trip.
    timer.current = setTimeout(() => {
      setPlacing(false);
      setReviewOpen(false);
      onPlaced(`KC-${20000 + lines.length * 137 + Math.round(total / 100)}`, form.email.trim());
    }, 900);
  };

  return (
    <View style={{ flex: 1 }}>
      <ShopBar title="Checkout" onBack={onBack} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.xl, paddingBottom: bottomInset + spacing.xl }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent style={{ gap: spacing.md }}>
            <Input label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" {...field('email')} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delivery address</CardTitle>
          </CardHeader>
          <CardContent style={{ gap: spacing.md }}>
            <Input label="Full name" autoComplete="name" {...field('name')} />
            <Input label="Street address" autoComplete="street-address" {...field('address')} />
            <View style={{ flexDirection: 'row', gap: spacing.md }}>
              <Input label="City" style={{ flex: 1 }} {...field('city')} />
              <Input label="Postcode" style={{ flex: 1 }} autoComplete="postal-code" {...field('postcode')} />
            </View>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Shipping</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={shippingId} onValueChange={setShippingId} accessibilityLabel="Shipping method">
              {SHIPPING.map((s) => {
                const free = s.id === 'standard' && items >= FREE_SHIPPING_FROM;
                return <RadioGroupItem key={s.id} value={s.id} label={`${s.label}, ${free ? 'free' : money(s.price)}`} />;
              })}
            </RadioGroup>
          </CardContent>
        </Card>

        <Button size="lg" onPress={review}>
          {`Review order · ${money(total)}`}
        </Button>
        {submitted && Object.keys(errors).length > 0 ? (
          <Text variant="label" tone="muted" accessibilityLiveRegion="polite">
            Fix the highlighted fields to continue.
          </Text>
        ) : null}
      </ScrollView>

      <Sheet open={reviewOpen} onOpenChange={(open) => !placing && setReviewOpen(open)}>
        <SheetContent sheetHeight={520} bottomInset={bottomInset}>
          <SheetHeader>
            <SheetTitle>Order summary</SheetTitle>
          </SheetHeader>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.md }}>
            {lines.map((line) => {
              const product = findProduct(line.productId);
              return (
                <View key={line.key} style={{ gap: spacing.xs }}>
                  <TotalRow label={`${line.qty} x ${product.name}`} amount={money(lineTotal(line))} />
                  <Text variant="label" tone="muted">
                    {`${colourOf(product, line.colourId).name} / ${line.size}`}
                  </Text>
                </View>
              );
            })}
            <Separator />
            <TotalRow label="Subtotal" amount={money(items)} />
            <TotalRow label="Shipping" amount={shipping === 0 ? 'Free' : money(shipping)} />
            <TotalRow label="Total" amount={money(total)} strong />
            <Text variant="label" tone="muted">
              {`Ships to ${form.name.trim()}, ${form.address.trim()}, ${form.city.trim()} ${form.postcode.trim()}`}
            </Text>
          </ScrollView>
          <SheetFooter>
            <Button size="lg" loading={placing} onPress={place} accessibilityLabel={`Place order, ${money(total)}`}>
              {`Place order · ${money(total)}`}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </View>
  );
}

export function OrderPlaced({
  orderNumber,
  email,
  bottomInset,
  onDone,
}: {
  orderNumber: string;
  email: string;
  bottomInset: number;
  onDone: () => void;
}) {
  return (
    <View style={{ flex: 1 }}>
      <ShopBar title="Order placed" onBack={onDone} />
      <View style={{ flex: 1, justifyContent: 'center', paddingBottom: bottomInset }}>
        <EmptyState>
          <EmptyStateIcon>{(color) => <CheckIcon size={28} color={color} />}</EmptyStateIcon>
          <EmptyStateTitle>{`Order ${orderNumber} is in`}</EmptyStateTitle>
          <EmptyStateDescription>
            {`A receipt is on its way to ${email}. We'll send tracking as soon as it leaves the workshop.`}
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button onPress={onDone}>Keep shopping</Button>
          </EmptyStateActions>
        </EmptyState>
      </View>
    </View>
  );
}
