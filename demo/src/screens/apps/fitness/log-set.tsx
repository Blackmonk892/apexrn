import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Badge,
  BrutalSurface,
  Button,
  Card,
  CardDescription,
  CardTitle,
  ListItem,
  NumberInput,
  SegmentedControl,
  Separator,
  Slider,
  Text,
  spacing,
  useToast,
} from '@apexrn/ui';
import { LB_PER_KG, lowerB, toUnit, type Unit } from './data';
import { TopBar } from './shared';

interface LoggedSet {
  id: number;
  weightKg: number;
  reps: number;
  rpe: number;
}

const formatRpe = (v: number) => `RPE ${v % 1 === 0 ? v : v.toFixed(1)}`;

export function LogSetPage({ exerciseId, onBack }: { exerciseId: string; onBack: () => void }) {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const exercise = lowerB.exercises.find((e) => e.id === exerciseId) ?? lowerB.exercises[0];

  const [unit, setUnit] = useState<Unit>('kg');
  const [weight, setWeight] = useState(exercise.sets[0].weightKg);
  const [reps, setReps] = useState(exercise.sets[0].reps);
  const [rpe, setRpe] = useState(8);
  const [logged, setLogged] = useState<LoggedSet[]>([]);

  const planned = exercise.sets.length;
  const nextIndex = Math.min(logged.length, planned - 1);
  const finished = logged.length >= planned;

  const changeUnit = (next: string) => {
    const u = next as Unit;
    if (u === unit) return;
    const kg = unit === 'kg' ? weight : weight / LB_PER_KG;
    setWeight(toUnit(kg, u));
    setUnit(u);
  };

  const show = (kg: number) => `${toUnit(kg, unit)} ${unit}`;

  const save = () => {
    const weightKg = unit === 'kg' ? weight : weight / LB_PER_KG;
    const setNo = logged.length + 1;
    setLogged((prev) => [...prev, { id: setNo, weightKg, reps, rpe }]);
    toast.success(`Set ${setNo} saved`, `${exercise.name} · ${weight} ${unit} × ${reps} @ ${formatRpe(rpe)}`);
    // Pre-fill the next planned set so the common case is one tap.
    const next = exercise.sets[Math.min(setNo, planned - 1)];
    setWeight(toUnit(next.weightKg, unit));
    setReps(next.reps);
  };

  return (
    <View style={styles.fill}>
      <TopBar title="Log a set" subtitle={exercise.name} onBack={onBack} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.lg + insets.bottom }}
      >
        <View style={[styles.row, { gap: spacing.md }]}>
          <View style={styles.fill}>
            <Text variant="title">{exercise.name}</Text>
            <Text tone="muted">
              Planned: {planned} × {exercise.sets[0].reps} @ {show(exercise.sets[0].weightKg)} · rest {exercise.rest}
            </Text>
          </View>
          <Badge variant={finished ? 'success' : 'primary'} label={`${Math.min(logged.length, planned)}/${planned}`} />
        </View>

        <Card>
          <View style={{ gap: spacing.lg }}>
            <CardTitle>{finished ? 'Extra set' : `Set ${nextIndex + 1}`}</CardTitle>
            <SegmentedControl
              accessibilityLabel="Weight unit"
              segments={[
                { value: 'kg', label: 'kg' },
                { value: 'lb', label: 'lb' },
              ]}
              value={unit}
              onValueChange={changeUnit}
            />
            <View style={[styles.row, { gap: spacing.md }]}>
              <NumberInput
                style={styles.fill}
                label={`Weight (${unit})`}
                value={weight}
                onValueChange={setWeight}
                min={0}
                max={unit === 'kg' ? 400 : 880}
                step={unit === 'kg' ? 2.5 : 5}
              />
              <NumberInput style={styles.fill} label="Reps" value={reps} onValueChange={setReps} min={1} max={50} />
            </View>
            <View style={{ gap: spacing.xs }}>
              <View style={styles.between}>
                <Text variant="label">Effort</Text>
                <Text variant="mono">{formatRpe(rpe)}</Text>
              </View>
              <Slider
                accessibilityLabel="Effort, rate of perceived exertion"
                value={rpe}
                onValueChange={setRpe}
                min={6}
                max={10}
                step={0.5}
                formatValue={formatRpe}
              />
              <CardDescription>8 means two clean reps left in the tank.</CardDescription>
            </View>
            <Button size="lg" onPress={save}>
              Save set
            </Button>
          </View>
        </Card>

        <Text variant="label" tone="muted">
          Today
        </Text>
        {logged.length === 0 ? (
          <Text tone="muted">No sets logged yet. Your first working set lands here.</Text>
        ) : (
          <BrutalSurface pressable={false} elevation="card">
            {logged.map((s, i) => (
              <View key={s.id}>
                {i > 0 ? <Separator /> : null}
                <ListItem title={`Set ${s.id}`} description={`${show(s.weightKg)} × ${s.reps}`} meta={formatRpe(s.rpe)} />
              </View>
            ))}
          </BrutalSurface>
        )}

        <Text variant="label" tone="muted">
          Cue
        </Text>
        <Text>{exercise.cue}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
});
