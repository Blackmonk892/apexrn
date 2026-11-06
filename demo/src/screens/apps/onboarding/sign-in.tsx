import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Button, Input, Text, spacing, useToast } from '@apexrn/ui';

import { EMAIL_PATTERN, type Nav, Screen, styles } from './shared';

export function SignInPage({ nav }: { nav: Nav }) {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const emailError = !EMAIL_PATTERN.test(email.trim()) ? 'Enter the email you signed up with.' : undefined;
  const passwordError = password ? undefined : 'Enter your password.';

  const submit = () => {
    setSubmitted(true);
    if (emailError || passwordError) {
      toast.error("Couldn't sign in", 'Fill in both fields and try again.');
      return;
    }
    setLoading(true);
    // Stands in for the network round trip so the loading state is visible.
    timer.current = setTimeout(() => {
      setLoading(false);
      toast.success('Signed in', `Syncing your shelf to this phone for ${email.trim()}.`);
    }, 900);
  };

  const forgot = () => {
    if (emailError) {
      setSubmitted(true);
      toast.warning('Email needed', 'Type your email first and we will send the reset link there.');
      return;
    }
    toast({ title: 'Reset link sent', description: `It is on its way to ${email.trim()}.`, variant: 'primary' });
  };

  return (
    <Screen title="Sign in" onBack={nav.pop}>
      <View style={{ gap: spacing.xs }}>
        <Text variant="title">Welcome back.</Text>
        <Text tone="muted">Your highlights and streak pick up where you left them.</Text>
      </View>

      <Input
        label="Email"
        value={email}
        onValueChange={setEmail}
        invalid={submitted && !!emailError}
        errorMessage={emailError}
        placeholder="ada@example.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        returnKeyType="next"
      />
      <Input
        label="Password"
        value={password}
        onValueChange={setPassword}
        invalid={submitted && !!passwordError}
        errorMessage={passwordError}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={submit}
      />

      <Button size="lg" style={styles.stretch} loading={loading} onPress={submit}>
        Sign in
      </Button>

      <View style={{ gap: spacing.xs }}>
        <Button variant="ghost" style={styles.stretch} onPress={forgot}>
          Forgot password?
        </Button>
        <Button variant="ghost" style={styles.stretch} onPress={() => nav.push('signup')}>
          New to Margin? Create an account
        </Button>
      </View>
    </Screen>
  );
}
