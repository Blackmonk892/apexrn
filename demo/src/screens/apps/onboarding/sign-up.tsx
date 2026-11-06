import React, { useState } from 'react';
import { View } from 'react-native';
import { Alert, Button, Checkbox, Input, Text, spacing } from '@apexrn/ui';

import { type Account, EMAIL_PATTERN, type Nav, Screen, StepProgress, styles } from './shared';

type Field = 'name' | 'email' | 'password';

function validate(account: Account): Record<Field, string | undefined> {
  const password = account.password;
  return {
    name: account.name.trim() ? undefined : 'Tell us what to call you.',
    email: !account.email.trim()
      ? 'Enter the email you want your notes tied to.'
      : EMAIL_PATTERN.test(account.email.trim())
        ? undefined
        : 'That address is missing something, e.g. ada@example.com.',
    password:
      password.length < 8
        ? `Use at least 8 characters (${password.length} so far).`
        : /\d/.test(password)
          ? undefined
          : 'Add at least one number.',
  };
}

interface SignUpPageProps {
  nav: Nav;
  account: Account;
  onChange: (next: Account) => void;
}

export function SignUpPage({ nav, account, onChange }: SignUpPageProps) {
  // Errors appear once a field has been left, or for every field after a submit attempt.
  const [touched, setTouched] = useState<Record<Field, boolean>>({ name: false, email: false, password: false });
  const [submitted, setSubmitted] = useState(false);
  const errors = validate(account);
  const show = (field: Field) => (touched[field] || submitted ? errors[field] : undefined);
  const touch = (field: Field) => setTouched((t) => ({ ...t, [field]: true }));
  const set = (patch: Partial<Account>) => onChange({ ...account, ...patch });

  const submit = () => {
    setSubmitted(true);
    if (errors.name || errors.email || errors.password || !account.acceptedTerms) return;
    nav.push('verify');
  };

  return (
    <Screen title="Create your account" onBack={nav.pop}>
      <StepProgress step={1} />

      <Input
        label="Name"
        required
        value={account.name}
        onValueChange={(name) => set({ name })}
        onBlur={() => touch('name')}
        invalid={!!show('name')}
        errorMessage={show('name')}
        placeholder="Ada Okafor"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
      />
      <Input
        label="Email"
        required
        value={account.email}
        onValueChange={(email) => set({ email })}
        onBlur={() => touch('email')}
        invalid={!!show('email')}
        errorMessage={show('email')}
        placeholder="ada@example.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        returnKeyType="next"
      />
      <Input
        label="Password"
        required
        description="At least 8 characters, including a number."
        value={account.password}
        onValueChange={(password) => set({ password })}
        onBlur={() => touch('password')}
        invalid={!!show('password')}
        errorMessage={show('password')}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={submit}
      />

      <View style={{ gap: spacing.sm }}>
        <Checkbox
          checked={account.acceptedTerms}
          onCheckedChange={(acceptedTerms) => set({ acceptedTerms })}
          label="I agree to the Terms of Service and Privacy Notice"
        />
        {submitted && !account.acceptedTerms ? (
          <Alert variant="warning" title="One more box to tick" description="We can't create the account until you accept the terms." />
        ) : null}
      </View>

      <Button size="lg" style={styles.stretch} onPress={submit}>
        Continue
      </Button>
      <Text tone="muted">We send a 6-digit code to this address next. Nothing else until you ask for it.</Text>
    </Screen>
  );
}
