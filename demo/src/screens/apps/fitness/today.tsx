import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  FAB,
  Marquee,
  PlusIcon,
  Progress,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  spacing,
  useTheme,
} from '@apexrn/ui';
import { athlete, lowerB, TODAY_KEY, week } from './data';
import { TopBar } from './shared';

const FAB_CLEARANCE = 96;

export function TodayPage({ onBack, onOpenWorkout }: { onBack: () => void; onOpenWorkout: () => void }) {
  const { colors } = useTheme();
  const today = TODAY_KEY;
  const doneCount = week.filter((d) => d.done).length;
  const planned = week.filter((d) => d.title !== 'Rest').length;

  return (
    <View style={styles.fill}>
      <TopBar title="Today" subtitle={athlete.block} onBack={onBack} />
      <Marquee text="Deload starts Monday · Squat target 140 kg × 5 · Sleep 7h+ before heavy days" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: FAB_CLEARANCE }}>
        <View style={[styles.row, { gap: spacing.md }]}>
          <View style={styles.fill}>
            <Text variant="title">Morning, Maya.</Text>
            <Text tone="muted">Lower B is on the board.</Text>
          </View>
          <Badge variant="accent" label={`${athlete.streak}-day streak`} />
        </View>

        <Card>
          <Progress value={doneCount} max={planned} label={`This week · ${doneCount} of ${planned} sessions`} />
        </Card>

        <Tabs defaultValue={today}>
          <TabsList>
            {week.map((d) => (
              <TabsTrigger key={d.key} value={d.key} accessibilityLabel={`${d.short}, ${d.title}${d.done ? ', done' : ''}`}>
                {d.short}
              </TabsTrigger>
            ))}
          </TabsList>
          {week.map((d) => (
            <TabsContent key={d.key} value={d.key} style={{ paddingTop: spacing.md }}>
              {d.title === lowerB.name ? (
                <Card>
                  <CardHeader>
                    <CardTitle>
                      {lowerB.name} — {lowerB.focus}
                    </CardTitle>
                    <CardDescription>
                      {lowerB.exercises.length} exercises · about {lowerB.minutes} min
                    </CardDescription>
                  </CardHeader>
                  <CardContent style={{ gap: spacing.xs }}>
                    {lowerB.exercises.slice(0, 3).map((e) => (
                      <Text key={e.id} variant="mono">
                        {e.name} · {e.sets.length} × {e.sets[0].reps}
                      </Text>
                    ))}
                    <Text tone="muted">+ {lowerB.exercises.length - 3} accessories</Text>
                  </CardContent>
                  <CardFooter>
                    <Button onPress={onOpenWorkout}>View workout</Button>
                  </CardFooter>
                </Card>
              ) : (
                <Card variant={d.done ? 'success' : 'default'} statusLabel={d.done ? 'Done' : undefined}>
                  <CardTitle>{d.title}</CardTitle>
                  <Text tone="muted" style={{ marginTop: spacing.xs }}>
                    {d.detail}
                  </Text>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>

        <Text variant="label" tone="muted">
          Coach note
        </Text>
        <Text>{lowerB.notes}</Text>
      </ScrollView>
      <FAB
        accessibilityLabel="Start workout"
        label="Start workout"
        icon={<PlusIcon color={colors.primaryForeground} />}
        onPress={onOpenWorkout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
