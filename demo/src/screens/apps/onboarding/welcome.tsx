import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Carousel, Text, spacing } from '@apexrn/ui';

import { type Nav, Screen, styles } from './shared';

interface Slide {
  id: string;
  headline: string;
  body: string;
}

const SLIDES: Slide[] = [
  {
    id: 'capture',
    headline: 'Keep every line that stopped you.',
    body: 'Photograph a page or paste a passage. Margin files it under the book, the chapter and the page number.',
  },
  {
    id: 'resurface',
    headline: 'Your notes come back when you need them.',
    body: 'Each morning you get five highlights from last month, so an idea outlives the last chapter.',
  },
  {
    id: 'habit',
    headline: 'Twenty minutes, most days.',
    body: 'Set a daily target and Margin keeps the streak for you. No leaderboards, no badges.',
  },
];

export function WelcomePage({ nav }: { nav: Nav }) {
  const [index, setIndex] = useState(0);

  return (
    <Screen title="Margin" subtitle="Reading notes that stay with you" onBack={nav.exit} backLabel="Back to the demo">
      <View style={{ marginHorizontal: -spacing.lg }}>
        <Carousel
          data={SLIDES}
          index={index}
          onIndexChange={setIndex}
          keyExtractor={(slide) => slide.id}
          showIndicators
          renderItem={({ item }) => (
            <Card>
              <View style={{ gap: spacing.md, minHeight: 260, justifyContent: 'flex-end' }}>
                <Text variant="display">{item.headline}</Text>
                <Text tone="muted">{item.body}</Text>
              </View>
            </Card>
          )}
        />
      </View>

      <View style={{ gap: spacing.sm }}>
        <Button size="lg" style={styles.stretch} onPress={() => nav.push('signup')}>
          Get started
        </Button>
        <Button variant="ghost" style={styles.stretch} onPress={() => nav.push('signin')}>
          I have an account
        </Button>
      </View>

      <Text tone="muted">Free for one shelf of up to 50 books. Your notes export as plain Markdown, any time.</Text>
    </Screen>
  );
}
