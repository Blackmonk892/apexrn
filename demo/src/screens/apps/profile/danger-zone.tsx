import React from 'react';
import { View } from 'react-native';
import {
  AlertDialog,
  Button,
  Card,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Text,
  spacing,
  useToast,
} from '@apexrn/ui';

export function DangerZone({ onSignOut }: { onSignOut: () => void }) {
  const toast = useToast();

  return (
    <Card variant="destructive" statusLabel="Irreversible">
      <View style={{ gap: spacing.md }}>
        <Text tone="muted">
          Signing out keeps your data. Deleting your account removes your posts, followers and drafts after a 14-day grace period.
        </Text>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Log out</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log out of Danfo?</DialogTitle>
              <DialogDescription>
                Drafts saved on this phone stay here. You will need your password or a magic link to sign back in.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Stay signed in</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button onPress={onSignOut}>Log out</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog
          title="Delete your account?"
          description="Your 128 posts, 4.2k followers and all drafts will be erased after 14 days. Sign in before then to cancel."
          cancelText="Keep account"
          actionText="Delete account"
          onAction={() =>
            toast({
              title: 'Deletion scheduled',
              description: 'Your account will be removed on 20 Nov. Sign in before then to keep it.',
              variant: 'warning',
              duration: 5000,
            })
          }
        >
          <Button variant="destructive">Delete account</Button>
        </AlertDialog>
      </View>
    </Card>
  );
}
