import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppBar,
  AppBarAction,
  Avatar,
  Badge,
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  FAB,
  ListItem,
  MenuIcon,
  PlusIcon,
  SearchBar,
  SearchIcon,
  SegmentedControl,
  spacing,
  useTheme,
} from '@apexrn/ui';

import { FOLDERS, type Folder, type Thread } from './data';
import { ThemeAction } from './theme-action';

interface Props {
  threads: Thread[];
  folder: Folder;
  onBack: () => void;
  onOpenFolders: () => void;
  onOpenThread: (id: string) => void;
  onCompose: () => void;
}

export function ThreadList({ threads, folder, onBack, onOpenFolders, onOpenThread, onCompose }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const inFolder = useMemo(() => threads.filter((t) => t.folder === folder), [threads, folder]);
  const unreadCount = inFolder.filter((t) => t.unread > 0).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inFolder.filter((t) => {
      if (filter === 'unread' && t.unread === 0) return false;
      if (!q) return true;
      return t.name.toLowerCase().includes(q) || t.messages.some((msg) => msg.text.toLowerCase().includes(q));
    });
  }, [inFolder, filter, query]);

  const folderLabel = FOLDERS.find((f) => f.value === folder)?.label ?? 'Inbox';

  return (
    <View style={styles.fill}>
      <AppBar
        title={folderLabel}
        subtitle={unreadCount ? `${unreadCount} unread` : 'All read'}
        size="large"
        topInset={insets.top}
        onBack={onBack}
        backLabel="Leave Messages"
        trailing={
          <>
            <AppBarAction
              label="Folders"
              onPress={onOpenFolders}
              icon={(color) => <MenuIcon color={color} size={20} />}
            />
            <ThemeAction />
          </>
        }
      />

      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.lg, gap: spacing.md }}>
        <SearchBar
          value={query}
          onValueChange={setQuery}
          placeholder="Search people and messages"
          accessibilityLabel="Search messages"
        />
        <SegmentedControl
          value={filter}
          onValueChange={setFilter}
          segments={[
            { value: 'all', label: 'All' },
            { value: 'unread', label: unreadCount ? `Unread ${unreadCount}` : 'Unread' },
          ]}
        />
      </View>

      <FlatList
        data={visible}
        keyExtractor={(t) => t.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: spacing.lg,
          gap: spacing.sm,
          // Room for the FAB so it never covers the last row.
          paddingBottom: insets.bottom + spacing['3xl'] * 2,
        }}
        renderItem={({ item }) => {
          const last = item.messages[item.messages.length - 1];
          const preview = last ? (last.from === 'me' ? `You: ${last.text}` : last.text) : 'No messages yet';
          return (
            <ListItem
              title={item.name}
              description={preview}
              meta={last?.time}
              leading={<Avatar name={item.name} size="md" />}
              trailing={
                item.unread > 0 ? (
                  <Badge variant="primary" count={item.unread} />
                ) : item.muted ? (
                  <Badge variant="outline" label="Muted" />
                ) : undefined
              }
              onPress={() => onOpenThread(item.id)}
              accessibilityLabel={`${item.name}${item.unread ? `, ${item.unread} unread` : ''}${item.muted ? ', muted' : ''}. ${preview}`}
            />
          );
        }}
        ListEmptyComponent={
          <EmptyState>
            <EmptyStateIcon>{(color) => <SearchIcon color={color} size={28} />}</EmptyStateIcon>
            {query.trim() ? (
              <>
                <EmptyStateTitle>No results for “{query.trim()}”</EmptyStateTitle>
                <EmptyStateDescription>
                  Check the spelling, or search {folder === 'inbox' ? 'Archived' : 'Inbox'} from the folders menu.
                </EmptyStateDescription>
              </>
            ) : filter === 'unread' ? (
              <>
                <EmptyStateTitle>You're caught up</EmptyStateTitle>
                <EmptyStateDescription>Nothing unread in {folderLabel}.</EmptyStateDescription>
              </>
            ) : (
              <>
                <EmptyStateTitle>{folderLabel} is empty</EmptyStateTitle>
                <EmptyStateDescription>Conversations you move here will show up in this list.</EmptyStateDescription>
              </>
            )}
          </EmptyState>
        }
      />

      <FAB
        accessibilityLabel="New message"
        icon={<PlusIcon color={colors.primaryForeground} size={24} />}
        insets={{ bottom: insets.bottom }}
        visible={folder === 'inbox'}
        onPress={onCompose}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
