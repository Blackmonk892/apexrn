import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Alert, Button, InputOTP, Text, spacing, useToast } from '@apexrn/ui';

import { type Nav, Screen, StepProgress, styles } from './shared';

const DEMO_CODE = '123456';
const RESEND_SECONDS = 30;

export function VerifyPage({ nav, email }: { nav: Nav; email: string }) {
  const toast = useToast();
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  const check = (value: string) => {
    if (value === DEMO_CODE) {
      setWrong(false);
      nav.push('preferences');
      return;
    }
    setWrong(true);
    setAttempts((n) => n + 1);
  };

  const resend = () => {
    setCode('');
    setWrong(false);
    setSecondsLeft(RESEND_SECONDS);
    toast.success('New code sent', `Check ${email || 'your inbox'}. Codes expire after 10 minutes.`);
  };

  const remaining = `0:${String(secondsLeft).padStart(2, '0')}`;

  return (
    <Screen title="Check your email" onBack={nav.pop}>
      <StepProgress step={2} />

      <View style={{ gap: spacing.xs }}>
        <Text variant="title">Enter the 6-digit code</Text>
        <Text tone="muted">We sent it to {email.trim() || 'your email address'}.</Text>
      </View>

      <InputOTP
        length={6}
        value={code}
        onValueChange={(value) => {
          setCode(value);
          if (wrong) setWrong(false);
        }}
        onComplete={check}
        invalid={wrong}
        accessibilityLabel="Verification code"
      />

      {wrong ? (
        <Alert
          variant="destructive"
          title="That code doesn't match"
          description={
            attempts > 2
              ? 'Still not right. Request a new code below; the old one stops working.'
              : 'Check the latest email from Margin. Older codes stop working once a new one is sent.'
          }
        />
      ) : null}

      <Text variant="mono" tone="muted">
        Demo build: the code is {DEMO_CODE}.
      </Text>

      <Button size="lg" style={styles.stretch} disabled={code.length < 6} onPress={() => check(code)}>
        Verify email
      </Button>

      <View style={{ gap: spacing.xs }}>
        <Button
          variant="ghost"
          style={styles.stretch}
          disabled={secondsLeft > 0}
          onPress={resend}
          accessibilityHint={secondsLeft > 0 ? `Available in ${secondsLeft} seconds` : undefined}
        >
          {secondsLeft > 0 ? `Resend code in ${remaining}` : 'Resend code'}
        </Button>
        <Button variant="ghost" style={styles.stretch} onPress={nav.pop}>
          Use a different email
        </Button>
      </View>
    </Screen>
  );
}
