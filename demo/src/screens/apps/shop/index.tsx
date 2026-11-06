import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNav, BottomNavItem, HomeIcon, MenuIcon, Toaster, useTheme } from '@apexrn/ui';

import { CartPage } from './cart-page';
import { CheckoutPage, OrderPlaced } from './checkout-page';
import type { CartLine } from './data';
import { ProductList } from './product-list';
import { ProductPage } from './product-page';

type Page =
  | { name: 'list' }
  | { name: 'product'; id: string }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'placed'; orderNumber: string; email: string };

const MAX_QTY = 10;

// A returning customer: one piece already waiting in the cart.
const STARTING_CART: CartLine[] = [{ key: 'pocket-tee/M/black', productId: 'pocket-tee', size: 'M', colourId: 'black', qty: 2 }];

export default function ShopApp({ onBack }: { onBack: () => void }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [stack, setStack] = useState<Page[]>([{ name: 'list' }]);
  const [cart, setCart] = useState<CartLine[]>(STARTING_CART);
  const page = stack[stack.length - 1];

  const push = (next: Page) => setStack((s) => [...s, next]);
  const pop = useCallback(() => {
    if (stack.length > 1) setStack((s) => s.slice(0, -1));
    else onBack();
  }, [stack.length, onBack]);

  // Android back walks the page stack, then leaves the app. A ref keeps one listener for the app's lifetime.
  const popRef = useRef(pop);
  popRef.current = pop;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      popRef.current();
      return true;
    });
    return () => sub.remove();
  }, []);

  const addLine = (line: Omit<CartLine, 'key'>) => {
    const key = `${line.productId}/${line.size}/${line.colourId}`;
    setCart((lines) => {
      const existing = lines.find((l) => l.key === key);
      if (!existing) return [...lines, { ...line, key }];
      return lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l));
    });
  };

  const tab = page.name === 'list' ? 'shop' : page.name === 'cart' ? 'cart' : null;
  const cartCount = cart.reduce((n, l) => n + l.qty, 0);
  // With the bottom nav showing, it owns the home-indicator inset.
  const bottomInset = tab ? 0 : insets.bottom;
  const toShop = () => setStack([{ name: 'list' }]);
  const toCart = () => setStack([{ name: 'list' }, { name: 'cart' }]);

  const content = (() => {
    switch (page.name) {
      case 'list':
        return <ProductList onBack={pop} onOpen={(id) => push({ name: 'product', id })} />;
      case 'product':
        return <ProductPage key={page.id} productId={page.id} onBack={pop} onAdd={addLine} onViewCart={() => push({ name: 'cart' })} />;
      case 'cart':
        return (
          <CartPage
            lines={cart}
            bottomInset={bottomInset}
            onBack={pop}
            onRemove={(key) => setCart((lines) => lines.filter((l) => l.key !== key))}
            onBrowse={toShop}
            onCheckout={() => push({ name: 'checkout' })}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            lines={cart}
            bottomInset={bottomInset}
            onBack={pop}
            onPlaced={(orderNumber, email) => {
              setCart([]);
              setStack([{ name: 'list' }, { name: 'placed', orderNumber, email }]);
            }}
          />
        );
      case 'placed':
        return <OrderPlaced orderNumber={page.orderNumber} email={page.email} bottomInset={bottomInset} onDone={toShop} />;
    }
  })();

  return (
    <Toaster topInset={insets.top}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={{ flex: 1 }}>{content}</View>
        {tab ? (
          <BottomNav value={tab} onValueChange={(v) => (v === 'shop' ? toShop() : toCart())} bottomInset={insets.bottom}>
            <BottomNavItem value="shop" label="Shop" icon={(color) => <HomeIcon size={22} color={color} />} />
            <BottomNavItem
              value="cart"
              label="Cart"
              badge={cartCount}
              // No bag glyph in the icon set; the three-line receipt mark stands in.
              icon={(color) => <MenuIcon size={22} color={color} />}
            />
          </BottomNav>
        ) : null}
      </View>
    </Toaster>
  );
}
