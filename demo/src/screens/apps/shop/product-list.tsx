import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';
import {
  Badge,
  Button,
  Card,
  Chip,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  SearchBar,
  SearchIcon,
  Text,
  spacing,
} from '@apexrn/ui';

import { ProductShot, ShopBar } from './chrome';
import { CATEGORIES, PRODUCTS, money, type Product } from './data';

type Filter = (typeof CATEGORIES)[number];

export function ProductList({ onBack, onOpen }: { onBack: () => void; onOpen: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Filter>('All');

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!needle || p.name.toLowerCase().includes(needle) || p.category.toLowerCase().includes(needle)),
    );
  }, [query, category]);

  const clear = () => {
    setQuery('');
    setCategory('All');
  };

  const header = (
    <View style={{ gap: spacing.md, paddingBottom: spacing.md }}>
      <SearchBar
        value={query}
        onValueChange={setQuery}
        placeholder="Search jackets, denim, boots"
        accessibilityLabel="Search the shop"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        // Negative margin lets the chip row run to the screen edge while the first chip lines up with the page.
        style={{ marginHorizontal: -spacing.lg }}
        contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm }}
      >
        {CATEGORIES.map((c) => (
          <Chip key={c} label={c} selected={category === c} onSelectedChange={() => setCategory(c)} />
        ))}
      </ScrollView>
      <Text variant="label" tone="muted">
        {results.length === 1 ? '1 product' : `${results.length} products`}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <ShopBar title="Kiln & Co." subtitle="Autumn workwear" size="large" onBack={onBack} />
      <FlatList
        // An odd count gets a blank cell so the last card keeps the column width instead of stretching.
        data={results.length % 2 ? [...results, null] : results}
        keyExtractor={(p) => p?.id ?? 'spacer'}
        numColumns={2}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={header}
        columnWrapperStyle={{ gap: spacing.lg }}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
        renderItem={({ item }) =>
          item ? <ProductCard product={item} onPress={() => onOpen(item.id)} /> : <View style={{ flex: 1 }} />
        }
        ListEmptyComponent={
          <EmptyState>
            <EmptyStateIcon>{(color) => <SearchIcon size={28} color={color} />}</EmptyStateIcon>
            <EmptyStateTitle>Nothing matches</EmptyStateTitle>
            <EmptyStateDescription>
              {query ? `No ${category === 'All' ? 'products' : category.toLowerCase()} match "${query}".` : `No ${category.toLowerCase()} in stock right now.`}
            </EmptyStateDescription>
            <EmptyStateActions>
              <Button variant="outline" onPress={clear}>
                Clear filters
              </Button>
            </EmptyStateActions>
          </EmptyState>
        }
      />
    </View>
  );
}

function ProductCard({ product, onPress }: { product: Product; onPress: () => void }) {
  const lead = product.colourways[0];

  return (
    <Card
      onPress={onPress}
      style={{ flex: 1 }}
      accessibilityLabel={`${product.name}, ${money(product.price)}${product.tag ? `, ${product.tag}` : ''}`}
    >
      {/* Card pads its body; the shot bleeds to the border like a photo would. */}
      <View style={{ margin: -spacing.lg, marginBottom: spacing.md }}>
        <ProductShot swatch={lead.swatch} caption={product.category} height={120} />
      </View>
      <View style={{ gap: spacing.xs }}>
        <Text variant="strong" numberOfLines={2}>
          {product.name}
        </Text>
        <Text variant="mono">{money(product.price)}</Text>
        {product.tag ? (
          <View style={{ flexDirection: 'row', marginTop: spacing.xs }}>
            <Badge variant={product.tag === 'New' ? 'accent' : 'warning'} label={product.tag} />
          </View>
        ) : null}
      </View>
    </Card>
  );
}
