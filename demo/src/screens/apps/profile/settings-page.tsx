import React, { Fragment, useState } from 'react';
import { View } from 'react-native';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  ChevronDownIcon,
  Label,
  ListItem,
  SegmentedControl,
  Separator,
  Switch,
  Text,
  spacing,
  useTheme,
  type ThemeMode,
} from '@apexrn/ui';

import { DangerZone } from './danger-zone';
import { notificationSettings, privacyTopics, type Page } from './data';

interface SettingsPageProps {
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
}

const themeSegments = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Label accessibilityRole="header">{heading}</Label>
      {children}
    </View>
  );
}

export function SettingsPage({ onNavigate, onSignOut }: SettingsPageProps) {
  const { colors, mode, setMode } = useTheme();
  const [notify, setNotify] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(notificationSettings.map((n) => [n.id, n.defaultOn])),
  );

  // Chevron rotated to point right: the row opens a page.
  const go = <View style={{ transform: [{ rotate: '-90deg' }] }}><ChevronDownIcon size={20} color={colors.foreground} /></View>;

  return (
    <>
      <Group heading="Account">
        <Card>
          <ListItem title="Edit profile" description="Name, bio, birthday, country" trailing={go} onPress={() => onNavigate('edit')} />
          <Separator />
          <ListItem title="Subscription" description="Pro · renews 14 Dec" trailing={go} onPress={() => onNavigate('subscription')} />
        </Card>
      </Group>

      <Group heading="Appearance">
        <SegmentedControl
          segments={themeSegments}
          value={mode}
          onValueChange={(v) => setMode(v as ThemeMode)}
          accessibilityLabel="Theme"
        />
        <Text variant="mono" tone="muted">
          System follows your device setting.
        </Text>
      </Group>

      <Group heading="Notifications">
        <Card>
          {notificationSettings.map((n, i) => (
            <Fragment key={n.id}>
              {i > 0 ? <Separator /> : null}
              <ListItem
                title={n.title}
                description={n.description}
                trailing={
                  <Switch
                    checked={notify[n.id]}
                    onCheckedChange={(on) => setNotify((s) => ({ ...s, [n.id]: on }))}
                    accessibilityLabel={`${n.title} notifications`}
                  />
                }
              />
            </Fragment>
          ))}
        </Card>
      </Group>

      <Group heading="Privacy">
        <Accordion type="single">
          {privacyTopics.map((topic) => (
            <AccordionItem key={topic.id} value={topic.id}>
              <AccordionTrigger>{topic.title}</AccordionTrigger>
              <AccordionContent>
                <Text>{topic.body}</Text>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Group>

      <Group heading="Danger zone">
        <DangerZone onSignOut={onSignOut} />
      </Group>
    </>
  );
}
