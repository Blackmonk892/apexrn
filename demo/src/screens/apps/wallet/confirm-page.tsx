import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Alert, Button, InputOTP, Text, spacing, useToast } from '@apexrn/ui';

import { ACCOUNT, formatMoney } from './data';
import type { Transfer } from './send-page';

interface ConfirmPageProps {
  transfer: Transfer;
  onSent: (transfer: Transfer) => void;
  onDone: () => void;
}

// The mock bank rejects this one code so the error state can be seen.
const REJECTED_CODE = '000000';

export function ConfirmPage({ transfer, onSent, onDone }: ConfirmPageProps) {
  const toast = useToast();
  const [code, setCode] = useState('');
  const [phase, setPhase] = useState<'entry' | 'verifying' | 'invalid' | 'sent'>('entry');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const verify = (value: string) => {
    setPhase('verifying');
    timer.current = setTimeout(() => {
      if (value === REJECTED_CODE) {
        setPhase('invalid');
        return;
      }
      setPhase('sent');
      onSent(transfer);
      toast.success(`${formatMoney(transfer.cents)} sent`, `${transfer.recipient.name} has it now.`);
    }, 900);
  };

  if (phase === 'sent') {
    return (
      <View style={{ gap: spacing.xl }}>
        <Alert
          variant="success"
          title="Transfer complete"
          description={`${formatMoney(transfer.cents)} is in ${transfer.recipient.name}’s account. Reference WL-58210-${ACCOUNT.last4}.`}
        />
        <View style={{ gap: spacing.xs }}>
          <Text variant="label" tone="muted">
            Sent to
          </Text>
          <Text variant="title">{transfer.recipient.name}</Text>
          {transfer.note ? <Text tone="muted">“{transfer.note}”</Text> : null}
        </View>
        <Button size="lg" onPress={onDone} style={styles.full}>
          Back to wallet
        </Button>
      </View>
    );
  }

  return (
    <View style={{ gap: spacing.xl }}>
      <View style={{ gap: spacing.sm }}>
        <Text variant="title" accessibilityRole="header">
          Enter the 6-digit code
        </Text>
        <Text tone="muted">
          We texted it to (415) ··· {ACCOUNT.phoneLast4}. It confirms you’re sending {formatMoney(transfer.cents)} to{' '}
          {transfer.recipient.name}.
        </Text>
      </View>

      <InputOTP
        length={6}
        value={code}
        onValueChange={(v) => {
          setCode(v);
          if (phase === 'invalid') setPhase('entry');
        }}
        onComplete={verify}
        invalid={phase === 'invalid'}
        disabled={phase === 'verifying'}
        accessibilityLabel="Confirmation code"
        autoFocus
      />

      {phase === 'invalid' ? (
        <Alert variant="destructive" title="That code didn’t match" description="Check the latest text from Wallet and try again." />
      ) : null}

      <Button
        size="lg"
        loading={phase === 'verifying'}
        disabled={code.length < 6 || phase !== 'entry'}
        onPress={() => verify(code)}
        style={styles.full}
      >
        Confirm transfer
      </Button>
      <Button
        variant="ghost"
        disabled={phase === 'verifying'}
        onPress={() => {
          setCode('');
          setPhase('entry');
          toast({ title: 'New code sent', description: `Texted to (415) ··· ${ACCOUNT.phoneLast4}` });
        }}
        style={styles.full}
      >
        Resend code
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  full: { alignSelf: 'stretch' },
});
