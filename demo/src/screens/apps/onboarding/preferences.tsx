import React from 'react';
import { View } from 'react-native';
import {
  Button,
  CheckIcon,
  Chip,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  Label,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Slider,
  Switch,
  Text,
  spacing,
} from '@apexrn/ui';

import { type Nav, type Preferences, Screen, StepProgress, styles } from './shared';

const INTERESTS = ['Literary fiction', 'History', 'Science', 'Philosophy', 'Poetry', 'Biography', 'Design', 'Economics'];

const GOALS = [
  { value: 'monthly', label: 'One book a month' },
  { value: 'fortnightly', label: 'A book every two weeks' },
  { value: 'finish', label: 'Finish the ones I started' },
];

interface PreferencesPageProps {
  nav: Nav;
  prefs: Preferences;
  onChange: (next: Preferences) => void;
}

export function PreferencesPage({ nav, prefs, onChange }: PreferencesPageProps) {
  const set = (patch: Partial<Preferences>) => onChange({ ...prefs, ...patch });
  const toggleInterest = (topic: string, on: boolean) =>
    set({ interests: on ? [...prefs.interests, topic] : prefs.interests.filter((t) => t !== topic) });
  const count = prefs.interests.length;

  return (
    <Screen title="Your reading" onBack={nav.pop}>
      <StepProgress step={3} />

      <View>
        <Label>What do you read?</Label>
        <Text tone="muted" style={{ marginBottom: spacing.md }}>
          Pick a few. Your morning highlights lean toward these.
        </Text>
        <View style={[styles.row, { gap: spacing.sm }]}>
          {INTERESTS.map((topic) => (
            <Chip
              key={topic}
              label={topic}
              selected={prefs.interests.includes(topic)}
              onSelectedChange={(on) => toggleInterest(topic, on)}
            />
          ))}
        </View>
      </View>

      <Separator />

      <View>
        <Label>Reading goal</Label>
        <RadioGroup value={prefs.goal} onValueChange={(goal) => set({ goal })} accessibilityLabel="Reading goal">
          {GOALS.map((g) => (
            <RadioGroupItem key={g.value} value={g.value} label={g.label} />
          ))}
        </RadioGroup>
      </View>

      <View>
        <Label>Daily reading time</Label>
        <Slider
          value={prefs.minutes}
          onValueChange={(minutes) => set({ minutes })}
          min={5}
          max={90}
          step={5}
          showValue
          formatValue={(v) => `${v} min`}
          accessibilityLabel="Daily reading time in minutes"
        />
      </View>

      <Switch
        checked={prefs.reminders}
        onCheckedChange={(reminders) => set({ reminders })}
        label="Remind me at 9:00 pm if I haven't read yet"
      />

      <Button size="lg" style={styles.stretch} disabled={count === 0} onPress={() => nav.reset('done')}>
        {count === 0 ? 'Pick at least one topic' : 'Finish setup'}
      </Button>
    </Screen>
  );
}

function listTopics(topics: string[]) {
  if (topics.length <= 2) return topics.join(' and ');
  return `${topics.slice(0, 2).join(', ')} and ${topics.length - 2} more`;
}

interface DonePageProps {
  nav: Nav;
  name: string;
  prefs: Preferences;
  onStartOver: () => void;
}

export function DonePage({ nav, name, prefs, onStartOver }: DonePageProps) {
  const goal = GOALS.find((g) => g.value === prefs.goal)?.label.toLowerCase() ?? 'your goal';
  const reminder = prefs.reminders ? ' We will nudge you at 9:00 pm on days you skip.' : '';

  return (
    <Screen title="All set" onBack={nav.pop} backLabel="Back to the demo">
      <EmptyState>
        <EmptyStateIcon>{(color) => <CheckIcon size={40} color={color} />}</EmptyStateIcon>
        <EmptyStateTitle>{name ? `Your shelf is ready, ${name}.` : 'Your shelf is ready.'}</EmptyStateTitle>
        <EmptyStateDescription>
          Highlights from {listTopics(prefs.interests)} come first. Aim: {goal}, {prefs.minutes} minutes a day.{reminder}
        </EmptyStateDescription>
        <EmptyStateActions>
          <Button onPress={nav.exit}>Add your first book</Button>
          <Button variant="ghost" onPress={onStartOver}>
            Start over
          </Button>
        </EmptyStateActions>
      </EmptyState>
    </Screen>
  );
}
