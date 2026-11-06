import React, { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerList,
  Text,
  useTheme,
} from '@apexrn/ui';

import { Compose } from './compose';
import { Conversation } from './conversation';
import { FOLDERS, THREADS, newMessageId, type Folder, type Thread } from './data';
import { ThreadList } from './thread-list';

type Page = { name: 'list' } | { name: 'thread'; id: string } | { name: 'compose' };

export default function MessagesApp({ onBack }: { onBack: () => void }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [stack, setStack] = useState<Page[]>([{ name: 'list' }]);
  const [threads, setThreads] = useState<Thread[]>(THREADS);
  const [folder, setFolder] = useState<Folder>('inbox');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const page = stack[stack.length - 1];
  const push = (next: Page) => setStack((s) => [...s, next]);
  const pop = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (drawerOpen) {
        setDrawerOpen(false);
      } else if (stack.length > 1) {
        pop();
      } else {
        onBack();
      }
      return true;
    });
    return () => sub.remove();
  }, [drawerOpen, stack.length, onBack]);

  const update = (id: string, change: (t: Thread) => Thread) =>
    setThreads((all) => all.map((t) => (t.id === id ? change(t) : t)));

  const openThread = (id: string) => {
    update(id, (t) => ({ ...t, unread: 0 }));
    push({ name: 'thread', id });
  };

  const sendTo = (id: string, text: string) =>
    update(id, (t) => ({
      ...t,
      messages: [...t.messages, { id: newMessageId(), from: 'me', text, time: 'Now' }],
    }));

  const composeSend = (to: string, text: string) => {
    const existing = threads.find((t) => t.name.toLowerCase() === to.toLowerCase());
    const id = existing?.id ?? `t${Date.now()}`;
    const message = { id: newMessageId(), from: 'me' as const, text, time: 'Now' };
    setThreads((all) =>
      existing
        ? all.map((t) => (t.id === id ? { ...t, folder: 'inbox', messages: [...t.messages, message] } : t))
        : [{ id, name: to, folder: 'inbox', unread: 0, muted: false, messages: [message] }, ...all],
    );
    setFolder('inbox');
    // Replace the compose page so back from the new conversation lands on the list.
    setStack((s) => [...s.slice(0, -1), { name: 'thread', id }]);
  };

  const moveAndLeave = (id: string, to: Folder) => {
    update(id, (t) => ({ ...t, folder: to }));
    pop();
  };

  const unreadIn = (f: Folder) => threads.filter((t) => t.folder === f && t.unread > 0).length;
  const current = page.name === 'thread' ? threads.find((t) => t.id === page.id) : undefined;

  return (
    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
      <View style={[styles.fill, { backgroundColor: colors.background }]}>
        {page.name === 'list' ? (
          <ThreadList
            threads={threads}
            folder={folder}
            onBack={onBack}
            onOpenFolders={() => setDrawerOpen(true)}
            onOpenThread={openThread}
            onCompose={() => push({ name: 'compose' })}
          />
        ) : page.name === 'compose' ? (
          <Compose onBack={pop} onSend={composeSend} />
        ) : current ? (
          <Conversation
            thread={current}
            onBack={pop}
            onSend={(text) => sendTo(current.id, text)}
            onToggleMute={() => update(current.id, (t) => ({ ...t, muted: !t.muted }))}
            onArchive={() => moveAndLeave(current.id, 'archived')}
            onBlock={() => moveAndLeave(current.id, 'spam')}
          />
        ) : null}

        <DrawerContent
          side="right"
          topInset={insets.top}
          bottomInset={insets.bottom}
          // Edge swipe only where the folders button lives.
          edgeWidth={page.name === 'list' ? undefined : 0}
          dismissLabel="Close folders"
        >
          <DrawerHeader title="Folders" subtitle="alex.moreno@fastmail.com" />
          <DrawerList>
            {FOLDERS.map((f, i) => {
              const unread = unreadIn(f.value);
              return (
                <DrawerItem
                  key={f.value}
                  label={f.label}
                  number={i + 1}
                  badge={unread || undefined}
                  active={folder === f.value}
                  onPress={() => {
                    setFolder(f.value);
                    setStack([{ name: 'list' }]);
                  }}
                />
              );
            })}
          </DrawerList>
          <DrawerFooter>
            <Text variant="mono" tone="muted">
              Spam older than 30 days is deleted automatically.
            </Text>
          </DrawerFooter>
        </DrawerContent>
      </View>
    </Drawer>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
