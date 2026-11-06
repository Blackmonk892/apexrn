import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Separator,
  Text,
  Textarea,
  spacing,
} from '@apexrn/ui';

import { RECIPIENTS, formatMoney, type Recipient } from './data';

export interface Transfer {
  recipient: Recipient;
  cents: number;
  note: string;
}

interface SendPageProps {
  balanceCents: number;
  bottomInset: number;
  onContinue: (transfer: Transfer) => void;
}

/** Parses "1,250.5" style input into cents; null when it isn't a positive amount. */
function toCents(text: string): number | null {
  const clean = text.replace(/,/g, '').trim();
  if (!/^\d+(\.\d{0,2})?$/.test(clean)) return null;
  const cents = Math.round(parseFloat(clean) * 100);
  return cents > 0 ? cents : null;
}

export function SendPage({ balanceCents, bottomInset, onContinue }: SendPageProps) {
  const [recipientId, setRecipientId] = useState<string>();
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [reviewOpen, setReviewOpen] = useState(false);

  const recipient = RECIPIENTS.find((r) => r.id === recipientId);
  const cents = toCents(amount);
  const tooMuch = cents !== null && cents > balanceCents;
  const amountError =
    amount.trim() === '' ? undefined : cents === null ? 'Enter an amount like 42.50' : tooMuch ? `You have ${formatMoney(balanceCents)} available` : undefined;
  const ready = !!recipient && cents !== null && !tooMuch;

  const confirm = () => {
    if (!recipient || cents === null) return;
    setReviewOpen(false);
    onContinue({ recipient, cents, note: note.trim() });
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <Select value={recipientId} onValueChange={setRecipientId}>
        <SelectTrigger label="To" placeholder="Choose a contact" required />
        <SelectContent title="Send to" bottomInset={bottomInset} searchPlaceholder="Search contacts">
          {RECIPIENTS.map((r) => (
            <SelectItem key={r.id} value={r.id} label={`${r.name}  ${r.handle}`} />
          ))}
        </SelectContent>
      </Select>

      <Input
        label="Amount"
        required
        value={amount}
        onValueChange={setAmount}
        placeholder="0.00"
        keyboardType="decimal-pad"
        leading={<Text variant="strong">$</Text>}
        description={`Available: ${formatMoney(balanceCents)}`}
        invalid={!!amountError}
        errorMessage={amountError}
      />

      <Textarea
        label="Note"
        value={note}
        onValueChange={setNote}
        placeholder="Dinner at Nopa, my half"
        maxLength={140}
        minRows={2}
      />

      <Text variant="body" tone="muted">
        Transfers to Wallet contacts arrive instantly and are free.
      </Text>

      <Button size="lg" disabled={!ready} onPress={() => setReviewOpen(true)} style={styles.full}>
        Review transfer
      </Button>

      <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review transfer</DialogTitle>
            <DialogDescription>Check the details. You’ll confirm with a code next.</DialogDescription>
          </DialogHeader>
          {recipient && cents !== null ? (
            <View style={{ gap: spacing.sm }}>
              <Text variant="display">{formatMoney(cents)}</Text>
              <Separator />
              <DetailRow label="To" value={`${recipient.name} (${recipient.handle})`} />
              <DetailRow label="From" value="Checking ···· 4417" />
              <DetailRow label="Fee" value="$0.00" />
              <DetailRow label="Arrives" value="Instantly" />
              {note.trim() ? <DetailRow label="Note" value={note.trim()} /> : null}
            </View>
          ) : null}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Edit</Button>
            </DialogClose>
            <Button onPress={confirm}>Continue</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.detail, { gap: spacing.md }]}>
      <Text variant="label" tone="muted">
        {label}
      </Text>
      <Text variant="body" style={styles.detailValue} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  full: { alignSelf: 'stretch' },
  detail: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  detailValue: { flexShrink: 1, textAlign: 'right' },
});
