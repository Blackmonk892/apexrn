import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, Button, Chip, Input, Text, Textarea, spacing } from '@apexrn/ui';

import { CONTACTS } from './data';
import { ThemeAction } from './theme-action';

interface Props {
  onBack: () => void;
  onSend: (to: string, text: string) => void;
}

export function Compose({ onBack, onSend }: Props) {
  const insets = useSafeAreaInsets();
  const [recipient, setRecipient] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [body, setBody] = useState('');

  const q = query.trim().toLowerCase();
  const suggestions = CONTACTS.filter((name) => !q || name.toLowerCase().includes(q)).slice(0, 6);
  // A typed name nobody matches is still a valid recipient: a new contact.
  const to = recipient ?? (query.trim() || null);
  const canSend = !!to && body.trim().length > 0;

  return (
    <View style={styles.fill}>
      <AppBar title="New message" topInset={insets.top} onBack={onBack} trailing={<ThemeAction />} />

      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: insets.bottom + spacing.xl }}
        >
          {recipient ? (
            <View style={{ gap: spacing.sm }}>
              <Text variant="label" tone="muted">
                To
              </Text>
              <View style={styles.wrap}>
                <Chip label={recipient} onRemove={() => setRecipient(null)} removeLabel={`Remove ${recipient}`} />
              </View>
            </View>
          ) : (
            <View style={{ gap: spacing.sm }}>
              <Input
                label="To"
                value={query}
                onValueChange={setQuery}
                placeholder="Name or number"
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
              />
              {suggestions.length > 0 ? (
                <View style={[styles.wrap, { gap: spacing.sm }]} accessibilityLabel="Suggested contacts">
                  {suggestions.map((name) => (
                    <Chip
                      key={name}
                      label={name}
                      onPress={() => {
                        setRecipient(name);
                        setQuery('');
                      }}
                    />
                  ))}
                </View>
              ) : (
                <Text tone="muted">No saved contact matches. You can still send to “{query.trim()}”.</Text>
              )}
            </View>
          )}

          <Textarea
            label="Message"
            value={body}
            onValueChange={setBody}
            placeholder={to ? `Write to ${to.split(' ')[0]}` : 'Pick someone first'}
            minRows={4}
            maxRows={8}
            maxLength={1000}
          />

          <Button onPress={() => to && onSend(to, body.trim())} disabled={!canSend}>
            Send message
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
});
