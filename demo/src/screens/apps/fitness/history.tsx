import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateTitle,
  Skeleton,
  Text,
  spacing,
} from '@apexrn/ui';
import { sameDay, sessionDate, sessions, type Session } from './data';
import { TopBar } from './shared';

// Stands in for a network fetch so the loading state is visible.
const FAKE_LATENCY_MS = 700;

function SessionCard({ session }: { session: Session }) {
  const date = sessionDate(session.daysAgo).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  return (
    <Card>
      <View style={[styles.row, { gap: spacing.sm }]}>
        <View style={styles.fill}>
          <Text variant="label" tone="muted">
            {date}
          </Text>
          <CardTitle>{session.name}</CardTitle>
        </View>
        {session.pr ? <Badge variant="success" label="PR" /> : null}
      </View>
      <CardDescription style={{ marginTop: spacing.xs }}>
        {session.duration} · {session.volume}
      </CardDescription>
      <Text variant="mono" style={{ marginTop: spacing.sm }}>
        {session.topSet}
      </Text>
    </Card>
  );
}

function LoadingCards() {
  return (
    <View style={{ gap: spacing.lg }} accessibilityLabel="Loading sessions">
      {[0, 1, 2].map((i) => (
        <Card key={i}>
          <Skeleton width="40%" height={spacing.md} />
          <Skeleton lines={2} style={{ marginTop: spacing.sm }} />
        </Card>
      ))}
    </View>
  );
}

export function HistoryPage({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();
  const [date, setDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);

  // Re-"fetch" whenever the filter changes.
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), FAKE_LATENCY_MS);
    return () => clearTimeout(t);
  }, [date]);

  const visible = date ? sessions.filter((s) => sameDay(sessionDate(s.daysAgo), date)) : sessions;
  const prCount = sessions.filter((s) => s.pr).length;

  return (
    <View style={styles.fill}>
      <TopBar title="History" subtitle={`${sessions.length} sessions · ${prCount} PRs in 2 weeks`} onBack={onBack} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
        <DatePicker value={date} onValueChange={setDate} max={new Date()}>
          <DatePickerTrigger label="Jump to a day" placeholder="All sessions" />
          <DatePickerContent bottomInset={insets.bottom} />
        </DatePicker>
        {date ? (
          <Button variant="outline" size="sm" onPress={() => setDate(null)} style={styles.start}>
            Show all sessions
          </Button>
        ) : null}

        {loading ? (
          <LoadingCards />
        ) : visible.length === 0 ? (
          <EmptyState>
            <EmptyStateTitle>No training that day</EmptyStateTitle>
            <EmptyStateDescription>Rest days count too. Pick another date or clear the filter.</EmptyStateDescription>
            <EmptyStateActions>
              <Button variant="secondary" onPress={() => setDate(null)}>
                Show all sessions
              </Button>
            </EmptyStateActions>
          </EmptyState>
        ) : (
          visible.map((s) => <SessionCard key={s.id} session={s} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  start: { alignSelf: 'flex-start' },
});
