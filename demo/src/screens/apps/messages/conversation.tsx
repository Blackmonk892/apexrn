import React, { useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AlertDialog,
  AppBar,
  AppBarAction,
  BrutalSurface,
  Button,
  ChevronDownIcon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Separator,
  Text,
  Textarea,
  spacing,
  useTheme,
} from '@apexrn/ui';

import type { Message, Thread } from './data';
import { ThemeAction } from './theme-action';

interface Props {
  thread: Thread;
  onBack: () => void;
  onSend: (text: string) => void;
  onToggleMute: () => void;
  onArchive: () => void;
  onBlock: () => void;
}

export function Conversation({ thread, onBack, onSend, onToggleMute, onArchive, onBlock }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const list = useRef<FlatList<Message>>(null);
  const [draft, setDraft] = useState('');
  const [confirmBlock, setConfirmBlock] = useState(false);

  const firstName = thread.name.split(' ')[0];
  const canSend = draft.trim().length > 0;

  const send = () => {
    if (!canSend) return;
    onSend(draft.trim());
    setDraft('');
  };

  return (
    <View style={styles.fill}>
      <AppBar
        title={thread.name}
        subtitle={thread.muted ? 'Muted' : undefined}
        topInset={insets.top}
        onBack={onBack}
        backLabel="Back to conversations"
        trailing={
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <AppBarAction
                  label="Conversation options"
                  icon={(color) => <ChevronDownIcon color={color} size={20} />}
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  label={thread.muted ? 'Unmute' : 'Mute'}
                  description={thread.muted ? 'Notify me about new messages' : 'Stop notifications for this chat'}
                  onSelect={onToggleMute}
                />
                {thread.folder === 'archived' ? null : (
                  <DropdownMenuItem label="Archive" description="Move out of your inbox" onSelect={onArchive} />
                )}
                <DropdownMenuItem
                  label="Block"
                  description={`${firstName} can no longer message you`}
                  destructive
                  onSelect={() => setConfirmBlock(true)}
                />
              </DropdownMenuContent>
            </DropdownMenu>
            <ThemeAction />
          </>
        }
      />

      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={list}
          data={thread.messages}
          keyExtractor={(msg) => msg.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
          onContentSizeChange={() => list.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => <Bubble message={item} sender={thread.name} />}
        />

        <Separator />
        <View
          style={[
            styles.composer,
            {
              gap: spacing.sm,
              paddingHorizontal: spacing.lg,
              paddingTop: spacing.sm,
              paddingBottom: insets.bottom + spacing.sm,
              backgroundColor: colors.background,
            },
          ]}
        >
          <Textarea
            value={draft}
            onValueChange={setDraft}
            placeholder={`Message ${firstName}`}
            accessibilityLabel={`Message to ${thread.name}`}
            minRows={1}
            maxRows={4}
            style={styles.fill}
          />
          <Button onPress={send} disabled={!canSend} accessibilityHint={`Sends your message to ${firstName}`}>
            Send
          </Button>
        </View>
      </KeyboardAvoidingView>

      <AlertDialog
        open={confirmBlock}
        onOpenChange={setConfirmBlock}
        title={`Block ${thread.name}?`}
        description={`${firstName} won't be able to message you, and this conversation moves to Spam. They are not told you blocked them.`}
        actionText="Block"
        onAction={onBlock}
      />
    </View>
  );
}

function Bubble({ message, sender }: { message: Message; sender: string }) {
  const { colors } = useTheme();
  const mine = message.from === 'me';
  const ink = mine ? colors.primaryForeground : colors.surfaceForeground;

  return (
    <View
      style={[styles.row, { alignItems: mine ? 'flex-end' : 'flex-start', gap: spacing.xs }]}
      accessible
      accessibilityLabel={`${mine ? 'You' : sender}, ${message.time}: ${message.text}`}
    >
      <BrutalSurface
        pressable={false}
        elevation={mine ? 'control' : 'flat'}
        borderWidth="control"
        backgroundColor={mine ? colors.primary : colors.surface}
        style={styles.bubble}
        surfaceStyle={{ paddingHorizontal: spacing.md, paddingVertical: spacing.sm }}
      >
        <Text tone="inherit" style={{ color: ink }}>
          {message.text}
        </Text>
      </BrutalSurface>
      <Text variant="mono" tone="muted">
        {message.time}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { width: '100%' },
  bubble: { maxWidth: '82%' },
  composer: { flexDirection: 'row', alignItems: 'flex-end' },
});
