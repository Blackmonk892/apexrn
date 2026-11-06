import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Button,
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Textarea,
  spacing,
  useToast,
} from '@apexrn/ui';

import { countries, type Profile } from './data';

interface EditPageProps {
  profile: Profile;
  onSave: (next: Profile) => void;
  onCancel: () => void;
}

const HANDLE_PATTERN = /^[a-z0-9._]{3,24}$/;
const today = new Date();
const oldest = new Date(today.getFullYear() - 110, 0, 1);

export function EditPage({ profile, onSave, onCancel }: EditPageProps) {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const [draft, setDraft] = useState(profile);
  const [saving, setSaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const nameMissing = draft.name.trim().length === 0;
  const handleInvalid = !HANDLE_PATTERN.test(draft.handle);

  const save = () => {
    if (nameMissing || handleInvalid) return;
    setSaving(true);
    // Stands in for the network round trip so the loading state is visible.
    timer.current = setTimeout(() => {
      setSaving(false);
      onSave({ ...draft, name: draft.name.trim() });
      toast.success('Profile saved', 'Your changes are live on your public page.');
    }, 600);
  };

  return (
    <>
      <Input
        label="Display name"
        required
        value={draft.name}
        onValueChange={(v) => set('name', v)}
        invalid={nameMissing}
        errorMessage="Add the name people know you by."
        autoComplete="name"
        textContentType="name"
      />
      <Input
        label="Username"
        required
        description="Lowercase letters, numbers, dots and underscores."
        value={draft.handle}
        onValueChange={(v) => set('handle', v.toLowerCase())}
        invalid={handleInvalid}
        errorMessage="Use 3 to 24 characters: a-z, 0-9, . or _"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Textarea
        label="Bio"
        value={draft.bio}
        onValueChange={(v) => set('bio', v)}
        maxLength={160}
        minRows={3}
        maxRows={6}
      />

      <DatePicker
        value={draft.birthday}
        onValueChange={(d) => set('birthday', d)}
        min={oldest}
        max={today}
      >
        <DatePickerTrigger label="Birthday" description="Only people you follow back can see this." placeholder="Add your birthday" />
        <DatePickerContent bottomInset={insets.bottom} />
      </DatePicker>

      <Select value={draft.country} onValueChange={(v) => set('country', v)}>
        <SelectTrigger label="Country" placeholder="Choose a country" />
        <SelectContent title="Country" searchable searchPlaceholder="Search countries" bottomInset={insets.bottom}>
          {countries.map((c) => (
            <SelectItem key={c.value} value={c.value} label={c.label} />
          ))}
        </SelectContent>
      </Select>

      <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
        <Button onPress={save} loading={saving} disabled={nameMissing || handleInvalid}>
          Save changes
        </Button>
        <Button variant="ghost" onPress={onCancel} disabled={saving}>
          Discard
        </Button>
      </View>
    </>
  );
}
