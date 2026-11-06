import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  BrutalSurface,
  ListItem,
  Separator,
  Text,
  spacing,
} from '@apexrn/ui';
import { lowerB } from './data';
import { TopBar } from './shared';

export function WorkoutPage({ onBack, onLog }: { onBack: () => void; onLog: (exerciseId: string) => void }) {
  const insets = useSafeAreaInsets();
  const totalSets = lowerB.exercises.reduce((n, e) => n + e.sets.length, 0);

  return (
    <View style={styles.fill}>
      <TopBar title={lowerB.name} subtitle={`${lowerB.focus} · ${lowerB.minutes} min`} onBack={onBack} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.lg + insets.bottom }}>
        <View style={[styles.row, { gap: spacing.sm }]}>
          <Badge label={`${lowerB.exercises.length} exercises`} />
          <Badge variant="outline" label={`${totalSets} sets`} />
          <Badge variant="warning" label="Heavy week" />
        </View>

        <Text variant="label" tone="muted">
          Tap an exercise to log a set
        </Text>
        <BrutalSurface pressable={false} elevation="card">
          {lowerB.exercises.map((e, i) => (
            <View key={e.id}>
              {i > 0 ? <Separator /> : null}
              <ListItem
                title={e.name}
                description={`${e.muscle} · rest ${e.rest}`}
                meta={`${e.sets.length}×${e.sets[0].reps}`}
                onPress={() => onLog(e.id)}
                accessibilityHint="Opens the set logger"
              />
            </View>
          ))}
        </BrutalSurface>

        <Accordion type="multiple" defaultValue={['sets']}>
          <AccordionItem value="sets">
            <AccordionTrigger>Set scheme</AccordionTrigger>
            <AccordionContent>
              <View style={{ gap: spacing.md }}>
                {lowerB.exercises.map((e) => (
                  <View key={e.id} style={{ gap: spacing.xs }}>
                    <Text variant="strong">{e.name}</Text>
                    <Text variant="mono" tone="muted">
                      {e.sets.map((s) => `${s.weightKg} kg × ${s.reps}`).join('  /  ')}
                    </Text>
                  </View>
                ))}
              </View>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="warmup">
            <AccordionTrigger>Warm-up</AccordionTrigger>
            <AccordionContent>
              <View style={{ gap: spacing.xs }}>
                {lowerB.warmup.map((w, i) => (
                  <Text key={w} variant="mono">
                    {i + 1}. {w}
                  </Text>
                ))}
              </View>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="cues">
            <AccordionTrigger>Technique cues</AccordionTrigger>
            <AccordionContent>
              <View style={{ gap: spacing.md }}>
                {lowerB.exercises.map((e) => (
                  <View key={e.id}>
                    <Text variant="strong">{e.name}</Text>
                    <Text tone="muted">{e.cue}</Text>
                  </View>
                ))}
              </View>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="notes">
            <AccordionTrigger>Coach notes</AccordionTrigger>
            <AccordionContent>
              <Text>{lowerB.notes}</Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
});
