import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  Carousel,
  Label,
  NumberInput,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Separator,
  Text,
  spacing,
  useToast,
} from '@apexrn/ui';

import { ProductShot, ShopBar } from './chrome';
import { colourOf, findProduct, money, type CartLine } from './data';

const SHOTS = ['Front', 'Back', 'Detail'];

export function ProductPage({
  productId,
  onBack,
  onAdd,
  onViewCart,
}: {
  productId: string;
  onBack: () => void;
  onAdd: (line: Omit<CartLine, 'key'>) => void;
  onViewCart: () => void;
}) {
  const product = findProduct(productId);
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const oneSize = product.sizes.length === 1;
  const [size, setSize] = useState<string | undefined>(oneSize ? product.sizes[0] : undefined);
  const [colourId, setColourId] = useState(product.colourways[0].id);
  const [qty, setQty] = useState(1);
  const [sizeMissing, setSizeMissing] = useState(false);
  const colour = colourOf(product, colourId);

  const add = () => {
    if (!size) {
      setSizeMissing(true);
      return;
    }
    onAdd({ productId: product.id, size, colourId, qty });
    toast({
      title: 'Added to cart',
      description: `${qty} x ${product.name}, ${colour.name}, ${size}`,
      variant: 'success',
      action: { label: 'View cart', onPress: onViewCart },
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <ShopBar title={product.category} onBack={onBack} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: spacing.lg, paddingBottom: insets.bottom + spacing.xl }}
      >
        <Carousel
          data={SHOTS}
          keyExtractor={(shot) => shot}
          showIndicators
          renderItem={({ item }) => (
            <ProductShot swatch={colour.swatch} caption={`${colour.name} / ${item}`} height={280} />
          )}
        />

        <View style={{ paddingHorizontal: spacing.lg, gap: spacing.lg, marginTop: spacing.md }}>
          <View style={{ gap: spacing.sm }}>
            {product.tag ? (
              <View style={{ flexDirection: 'row' }}>
                <Badge variant={product.tag === 'New' ? 'accent' : 'warning'} label={product.tag} />
              </View>
            ) : null}
            <Text variant="display">{product.name}</Text>
            <Text variant="title">{money(product.price)}</Text>
            <Text tone="muted">{product.blurb}</Text>
          </View>

          <Separator />

          <Select
            value={size}
            onValueChange={(next) => {
              setSize(next);
              setSizeMissing(false);
            }}
          >
            <SelectTrigger
              label="Size"
              placeholder="Choose a size"
              required
              disabled={oneSize}
              invalid={sizeMissing}
              errorMessage="Pick a size to add this to your cart."
            />
            <SelectContent title="Size" bottomInset={insets.bottom}>
              {product.sizes.map((s) => (
                <SelectItem key={s} label={s} value={s} />
              ))}
            </SelectContent>
          </Select>

          <View style={{ gap: spacing.sm }}>
            <Label>{`Colour: ${colour.name}`}</Label>
            <RadioGroup value={colourId} onValueChange={setColourId} accessibilityLabel="Colour">
              {product.colourways.map((c) => (
                <RadioGroupItem key={c.id} value={c.id} label={c.name} />
              ))}
            </RadioGroup>
          </View>

          <NumberInput label="Quantity" value={qty} onValueChange={setQty} min={1} max={10} />

          <Button size="lg" onPress={add}>
            {`Add to cart · ${money(product.price * qty)}`}
          </Button>
          <Text variant="label" tone="muted">
            Free standard shipping over $150. Free returns within 30 days.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
