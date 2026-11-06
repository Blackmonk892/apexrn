import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Badge, BrutalSurface, Card, ListItem, Separator, Switch, Text, spacing } from '@apexrn/ui';
import { athlete, records } from './data';
import { TopBar } from './shared';

const stats = [
  { label: 'Sessions', value: '41' },
  { label: 'Hours', value: '38.5' },
  { label: 'Streak', value: `${athlete.streak}d` },
];

export function ProfilePage({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.fill}>
      <TopBar title="Profile" onBack={onBack} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
        <View style={[styles.row, { gap: spacing.md }]}>
          <Avatar name={athlete.name} size="lg" />
          <View style={styles.fill}>
            <Text variant="title">{athlete.name}</Text>
            <Text tone="muted">{athlete.block}</Text>
          </View>
        </View>

        <View style={[styles.row, { gap: spacing.md }]}>
          {stats.map((s) => (
            <Card key={s.label} style={styles.fill} accessible accessibilityLabel={`${s.label}: ${s.value}`}>
              <Text variant="display">{s.value}</Text>
              <Text variant="label" tone="muted">
                {s.label}
              </Text>
            </Card>
          ))}
        </View>

        <Text variant="label" tone="muted">
          Personal records
        </Text>
        <BrutalSurface pressable={false} elevation="card">
          {records.map((r, i) => (
            <View key={r.lift}>
              {i > 0 ? <Separator /> : null}
              <ListItem title={r.lift} description={r.when} meta={r.best} />
            </View>
          ))}
        </BrutalSurface>

        <Text variant="label" tone="muted">
          Training settings
        </Text>
        <Card>
          <View style={{ gap: spacing.md }}>
            <Switch label="Rest timer sound" defaultChecked />
            <Switch label="Auto-fill last session's weights" defaultChecked />
            <Switch label="Weekly summary on Sunday" />
          </View>
        </Card>
        <Badge variant="outline" label="Deload week starts Monday" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
